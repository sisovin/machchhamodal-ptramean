import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

interface CreateCampaignRequest {
    name: string
    subject: string
    content: string
    audienceId: string
    scheduledAt?: string | null
    timezone?: string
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

        const body: CreateCampaignRequest = await request.json()

        if (!body.name || !body.subject || !body.content || !body.audienceId) {
            return Response.json({ error: 'All fields are required' }, { status: 400 })
        }

        // Verify audience belongs to workspace
        const audience = await prisma.audience.findFirst({
            where: {
                id: body.audienceId,
                workspaceId: params.id,
            },
        })

        if (!audience) {
            return Response.json({ error: 'Audience not found' }, { status: 404 })
        }

        // Create campaign
        const campaign = await prisma.campaign.create({
            data: {
                name: body.name.trim(),
                subject: body.subject.trim(),
                content: body.content.trim(),
                audienceId: body.audienceId,
                workspaceId: params.id,
                scheduledAt: body.scheduledAt ? new Date(body.scheduledAt) : null,
                timezone: body.timezone || 'UTC',
                status: body.scheduledAt ? 'scheduled' : 'draft',
            },
        })

        return Response.json({ campaign })
    } catch (error) {
        console.error('Create campaign error:', error)
        return Response.json({ error: 'Failed to create campaign' }, { status: 500 })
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

        // Get campaigns for workspace
        const campaigns = await prisma.campaign.findMany({
            where: { workspaceId: params.id },
            include: {
                audience: true,
                _count: {
                    select: { deliveries: true }
                }
            },
            orderBy: { createdAt: 'desc' },
        })

        return Response.json({ campaigns })
    } catch (error) {
        console.error('Get campaigns error:', error)
        return Response.json({ error: 'Failed to fetch campaigns' }, { status: 500 })
    }
}
