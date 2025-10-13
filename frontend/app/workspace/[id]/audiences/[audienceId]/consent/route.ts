import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

interface UpdateConsentRequest {
    subscriberId: string
    consentStatus: 'confirmed' | 'unsubscribed' | 'pending'
}

export async function POST(
    request: NextRequest,
    { params }: { params: { id: string; audienceId: string } }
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

        const body: UpdateConsentRequest = await request.json()

        if (!body.subscriberId || !body.consentStatus) {
            return Response.json({ error: 'Subscriber ID and consent status are required' }, { status: 400 })
        }

        // Verify subscriber belongs to audience
        const subscriber = await prisma.subscriber.findFirst({
            where: {
                id: body.subscriberId,
                audienceId: params.audienceId,
            },
        })

        if (!subscriber) {
            return Response.json({ error: 'Subscriber not found' }, { status: 404 })
        }

        // Update consent status
        const updatedSubscriber = await prisma.subscriber.update({
            where: { id: body.subscriberId },
            data: { consentStatus: body.consentStatus },
        })

        return Response.json({ subscriber: updatedSubscriber })
    } catch (error) {
        console.error('Update consent error:', error)
        return Response.json({ error: 'Failed to update consent' }, { status: 500 })
    }
}

// Public endpoint for double opt-in confirmation (no auth required)
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string; audienceId: string } }
) {
    try {
        const body = await request.json()
        const { token } = body

        if (!token) {
            return Response.json({ error: 'Confirmation token required' }, { status: 400 })
        }

        // In a real implementation, you'd verify the token and update consent
        // For now, this is a placeholder for the double opt-in flow

        return Response.json({ message: 'Consent confirmed' })
    } catch (error) {
        console.error('Confirm consent error:', error)
        return Response.json({ error: 'Failed to confirm consent' }, { status: 500 })
    }
}
