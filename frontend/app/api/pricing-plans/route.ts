import { NextRequest, NextResponse } from 'next/server'
import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET /api/pricing-plans - Get all pricing plans
export async function GET() {
    try {
        const plans = await prisma.pricingPlan.findMany({
            where: { isActive: true },
            include: {
                features: {
                    orderBy: { sortOrder: 'asc' }
                }
            },
            orderBy: { sortOrder: 'asc' }
        })

        return NextResponse.json({ plans })
    } catch (error) {
        console.error('Get pricing plans error:', error)
        return NextResponse.json({ error: 'Failed to fetch pricing plans' }, { status: 500 })
    }
}

// POST /api/pricing-plans - Create a new pricing plan
export async function POST(request: NextRequest) {
    try {
        const cookieStore = await cookies()
        const accessToken = cookieStore.get('accessToken')?.value

        if (!accessToken) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
        }

        const user = await getUserFromToken(accessToken)

        if (!user) {
            return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
        }

        // Check if user has admin role
        if (!user.roles.includes('admin')) {
            return NextResponse.json({ error: 'Access denied' }, { status: 403 })
        }

        const body = await request.json()

        if (!body.name || !body.displayName || typeof body.price !== 'number') {
            return NextResponse.json({ error: 'Name, display name, and price are required' }, { status: 400 })
        }

        // Create pricing plan
        const plan = await prisma.pricingPlan.create({
            data: {
                name: body.name.trim(),
                displayName: body.displayName.trim(),
                description: body.description?.trim(),
                price: body.price,
                currency: body.currency || 'USD',
                billingInterval: body.billingInterval || 'month',
                trialDays: body.trialDays || 0,
                isPopular: body.isPopular || false,
                isActive: body.isActive !== false,
                sortOrder: body.sortOrder || 0,
            },
        })

        // Create features if provided
        if (body.features && Array.isArray(body.features)) {
            for (const feature of body.features) {
                await prisma.planFeature.create({
                    data: {
                        planId: plan.id,
                        name: feature.name,
                        description: feature.description,
                        value: feature.value,
                        isIncluded: feature.isIncluded !== false,
                        sortOrder: feature.sortOrder || 0,
                    },
                })
            }
        }

        // Fetch the complete plan with features
        const completePlan = await prisma.pricingPlan.findUnique({
            where: { id: plan.id },
            include: {
                features: {
                    orderBy: { sortOrder: 'asc' }
                }
            }
        })

        return NextResponse.json({ plan: completePlan })
    } catch (error) {
        console.error('Create pricing plan error:', error)
        return NextResponse.json({ error: 'Failed to create pricing plan' }, { status: 500 })
    }
}
