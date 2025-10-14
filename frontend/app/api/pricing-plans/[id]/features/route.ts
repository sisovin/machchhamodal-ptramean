import { NextRequest, NextResponse } from 'next/server'
import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET /api/pricing-plans/[id]/features - Get features for a plan
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const features = await prisma.planFeature.findMany({
            where: { planId: params.id },
            orderBy: { sortOrder: 'asc' }
        })

        return NextResponse.json({ features })
    } catch (error) {
        console.error('Get plan features error:', error)
        return NextResponse.json({ error: 'Failed to fetch plan features' }, { status: 500 })
    }
}

// POST /api/pricing-plans/[id]/features - Add a feature to a plan
export async function POST(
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

        if (!user || !user.roles.includes('admin')) {
            return NextResponse.json({ error: 'Access denied' }, { status: 403 })
        }

        const body = await request.json()

        if (!body.name) {
            return NextResponse.json({ error: 'Feature name is required' }, { status: 400 })
        }

        // Verify plan exists
        const plan = await prisma.pricingPlan.findUnique({
            where: { id: params.id }
        })

        if (!plan) {
            return NextResponse.json({ error: 'Pricing plan not found' }, { status: 404 })
        }

        const feature = await prisma.planFeature.create({
            data: {
                planId: params.id,
                name: body.name.trim(),
                description: body.description?.trim(),
                value: body.value?.trim(),
                isIncluded: body.isIncluded !== false,
                sortOrder: body.sortOrder || 0,
            },
        })

        return NextResponse.json({ feature })
    } catch (error) {
        console.error('Create plan feature error:', error)
        return NextResponse.json({ error: 'Failed to create plan feature' }, { status: 500 })
    }
}
