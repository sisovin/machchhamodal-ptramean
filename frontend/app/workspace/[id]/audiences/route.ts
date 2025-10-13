import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

interface CreateAudienceRequest {
    name: string
    tags: string[]
}

export async function POST(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const cookieStore = await cookies()
        const accessToken = cookieStore.get('accessToken')?.value

        if (!accessToken) {
            return Response.json({ error: 'Not authenticated' }, { status: 401 })
        }

        const user = await getUserFromToken(accessToken)

        if (!user) {
            return Response.json({ error: 'Invalid token' }, { status: 401 })
        }

        // Check if user is member of workspace
        const membership = await prisma.workspaceMember.findFirst({
            where: {
                userId: user.id,
                workspaceId: params.id,
            },
        })

        if (!membership) {
            return Response.json({ error: 'Access denied' }, { status: 403 })
        }

        const body: CreateAudienceRequest = await request.json()

        if (!body.name || body.name.trim().length === 0) {
            return Response.json({ error: 'Audience name is required' }, { status: 400 })
        }

        // Create audience
        const audience = await prisma.audience.create({
            data: {
                name: body.name.trim(),
                tags: body.tags || [],
                ownerId: user.id,
                workspaceId: params.id,
            },
        })

        return Response.json({ audience })
    } catch (error) {
        console.error('Create audience error:', error)
        return Response.json({ error: 'Failed to create audience' }, { status: 500 })
    }
}

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const cookieStore = await cookies()
        const accessToken = cookieStore.get('accessToken')?.value

        if (!accessToken) {
            return Response.json({ error: 'Not authenticated' }, { status: 401 })
        }

        const user = await getUserFromToken(accessToken)

        if (!user) {
            return Response.json({ error: 'Invalid token' }, { status: 401 })
        }

        // Check if user is member of workspace
        const membership = await prisma.workspaceMember.findFirst({
            where: {
                userId: user.id,
                workspaceId: params.id,
            },
        })

        if (!membership) {
            return Response.json({ error: 'Access denied' }, { status: 403 })
        }

        // Get audiences for workspace
        const audiences = await prisma.audience.findMany({
            where: { workspaceId: params.id },
            include: {
                _count: {
                    select: { subscribers: true }
                }
            },
            orderBy: { createdAt: 'desc' },
        })

        return Response.json({ audiences })
    } catch (error) {
        console.error('Get audiences error:', error)
        return Response.json({ error: 'Failed to fetch audiences' }, { status: 500 })
    }
}
