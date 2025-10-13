import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

interface ImportSubscribersRequest {
    audienceId: string
    subscribers: Array<{
        email: string
        name?: string
        tags?: string[]
        customFields?: Record<string, string | number | boolean>
    }>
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

        const body: ImportSubscribersRequest = await request.json()

        if (!body.audienceId) {
            return Response.json({ error: 'Audience ID is required' }, { status: 400 })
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

        const subscribers = body.subscribers || []

        if (subscribers.length === 0) {
            return Response.json({ error: 'No subscribers to import' }, { status: 400 })
        }

        // Import subscribers
        const results = []
        for (const subscriber of subscribers) {
            try {
                // Check if subscriber already exists
                const existing = await prisma.subscriber.findUnique({
                    where: { email: subscriber.email },
                })

                if (existing) {
                    // Update existing subscriber
                    const updated = await prisma.subscriber.update({
                        where: { email: subscriber.email },
                        data: {
                            name: subscriber.name || existing.name,
                            tags: [...new Set([...(existing.tags || []), ...(subscriber.tags || [])])],
                            customFields: { ...(existing.customFields as Record<string, string | number | boolean> || {}), ...(subscriber.customFields || {}) },
                            audienceId: body.audienceId, // Move to this audience
                        },
                    })
                    results.push({ email: subscriber.email, status: 'updated', id: updated.id })
                } else {
                    // Create new subscriber
                    const created = await prisma.subscriber.create({
                        data: {
                            email: subscriber.email,
                            name: subscriber.name,
                            tags: subscriber.tags || [],
                            customFields: subscriber.customFields || {},
                            audienceId: body.audienceId,
                        },
                    })
                    results.push({ email: subscriber.email, status: 'created', id: created.id })
                }
            } catch {
                results.push({ email: subscriber.email, status: 'error', error: 'Failed to import' })
            }
        }

        return Response.json({
            message: `Imported ${results.filter(r => r.status !== 'error').length} subscribers`,
            results
        })
    } catch (error) {
        console.error('Import subscribers error:', error)
        return Response.json({ error: 'Failed to import subscribers' }, { status: 500 })
    }
}
