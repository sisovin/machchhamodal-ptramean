import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { sendCampaign } from '@/lib/email'

const prisma = new PrismaClient()

export async function POST(
    request: NextRequest,
    { params }: { params: { id: string; campaignId: string } }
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

        // Get campaign
        const campaign = await prisma.campaign.findFirst({
            where: {
                id: params.campaignId,
                workspaceId: params.id,
            },
            include: {
                audience: {
                    include: {
                        subscribers: {
                            where: {
                                consentStatus: 'confirmed',
                            },
                        },
                    },
                },
            },
        })

        if (!campaign) {
            return Response.json({ error: 'Campaign not found' }, { status: 404 })
        }

        if (campaign.status !== 'draft') {
            return Response.json({ error: 'Campaign has already been sent' }, { status: 400 })
        }

        // Update campaign status to sending
        await prisma.campaign.update({
            where: { id: params.campaignId },
            data: {
                status: 'sending',
                sentAt: new Date(),
            },
        })

        // Create deliveries for all confirmed subscribers
        const deliveries = campaign.audience.subscribers.map(subscriber => ({
            campaignId: params.campaignId,
            subscriberId: subscriber.id,
            status: 'pending',
        }))

        await prisma.delivery.createMany({
            data: deliveries,
        })

        // Send emails asynchronously (in a real app, this would be queued)
        const sendResults = await sendCampaign({
            campaignId: params.campaignId,
            subject: campaign.subject,
            content: campaign.content,
            subscribers: campaign.audience.subscribers.map(s => ({
                id: s.id,
                email: s.email,
                name: s.name,
            })),
        })

        // Update delivery statuses based on send results
        for (const result of sendResults) {
            await prisma.delivery.updateMany({
                where: {
                    campaignId: params.campaignId,
                    subscriberId: result.subscriberId,
                },
                data: {
                    status: result.status,
                    messageId: result.messageId,
                    sentAt: result.status === 'sent' ? new Date() : undefined,
                },
            })
        }

        // Update campaign status to sent
        await prisma.campaign.update({
            where: { id: params.campaignId },
            data: { status: 'sent' },
        })

        return Response.json({
            message: 'Campaign sent successfully',
            results: sendResults,
        })
    } catch (error) {
        console.error('Send campaign error:', error)

        // Update campaign status back to draft on error
        await prisma.campaign.update({
            where: { id: params.campaignId },
            data: { status: 'draft' },
        }).catch(() => { }) // Ignore errors here

        return Response.json({ error: 'Failed to send campaign' }, { status: 500 })
    }
}
