import { NextRequest, NextResponse } from 'next/server'
import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// PUT /api/pricing-plans/[id]/features/[featureId] - Update a feature
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string; featureId: string } }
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

        const feature = await prisma.planFeature.update({
            where: { id: params.featureId },
            data: {
                name: body.name?.trim(),
                description: body.description?.trim(),
                value: body.value?.trim(),
                isIncluded: body.isIncluded,
                sortOrder: body.sortOrder,
            },
        })

        return NextResponse.json({ feature })
    } catch (error) {
        console.error('Update plan feature error:', error)
        return NextResponse.json({ error: 'Failed to update plan feature' }, { status: 500 })
    }
}

// DELETE /api/pricing-plans/[id]/features/[featureId] - Delete a feature
export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string; featureId: string } }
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

        await prisma.planFeature.delete({
            where: { id: params.featureId }
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Delete plan feature error:', error)
        return NextResponse.json({ error: 'Failed to delete plan feature' }, { status: 500 })
    }
}
