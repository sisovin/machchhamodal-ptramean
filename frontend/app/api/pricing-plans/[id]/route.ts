import { NextRequest, NextResponse } from 'next/server'
import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET /api/pricing-plans/[id] - Get a specific pricing plan
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const plan = await prisma.pricingPlan.findUnique({
            where: { id: params.id },
            include: {
                features: {
                    orderBy: { sortOrder: 'asc' }
                }
            }
        })

        if (!plan) {
            return NextResponse.json({ error: 'Pricing plan not found' }, { status: 404 })
        }

        return NextResponse.json({ plan })
    } catch (error) {
        console.error('Get pricing plan error:', error)
        return NextResponse.json({ error: 'Failed to fetch pricing plan' }, { status: 500 })
    }
}

// PUT /api/pricing-plans/[id] - Update a pricing plan
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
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

        // Update pricing plan
        await prisma.pricingPlan.update({
            where: { id: params.id },
            data: {
                name: body.name?.trim(),
                displayName: body.displayName?.trim(),
                description: body.description?.trim(),
                price: body.price,
                currency: body.currency,
                billingInterval: body.billingInterval,
                trialDays: body.trialDays,
                isPopular: body.isPopular,
                isActive: body.isActive,
                sortOrder: body.sortOrder,
            },
        })

        // Update features if provided
        if (body.features && Array.isArray(body.features)) {
            // Delete existing features
            await prisma.planFeature.deleteMany({
                where: { planId: params.id }
            })

            // Create new features
            for (const feature of body.features) {
                await prisma.planFeature.create({
                    data: {
                        planId: params.id,
                        name: feature.name,
                        description: feature.description,
                        value: feature.value,
                        isIncluded: feature.isIncluded !== false,
                        sortOrder: feature.sortOrder || 0,
                    },
                })
            }
        }

        // Fetch the complete updated plan with features
        const completePlan = await prisma.pricingPlan.findUnique({
            where: { id: params.id },
            include: {
                features: {
                    orderBy: { sortOrder: 'asc' }
                }
            }
        })

        return NextResponse.json({ plan: completePlan })
    } catch (error) {
        console.error('Update pricing plan error:', error)
        return NextResponse.json({ error: 'Failed to update pricing plan' }, { status: 500 })
    }
}

// DELETE /api/pricing-plans/[id] - Delete a pricing plan
export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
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

        // Check if plan has active subscriptions
        const activeSubscriptions = await prisma.userSubscription.count({
            where: {
                planId: params.id,
                status: 'active'
            }
        })

        if (activeSubscriptions > 0) {
            return NextResponse.json({
                error: 'Cannot delete plan with active subscriptions'
            }, { status: 400 })
        }

        // Delete the plan (features will be deleted automatically due to cascade)
        await prisma.pricingPlan.delete({
            where: { id: params.id }
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Delete pricing plan error:', error)
        return NextResponse.json({ error: 'Failed to delete pricing plan' }, { status: 500 })
    }
}
