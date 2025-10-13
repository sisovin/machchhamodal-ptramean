import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(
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

    // Get audience with subscribers
    const audience = await prisma.audience.findFirst({
      where: {
        id: params.audienceId,
        workspaceId: params.id,
      },
      include: {
        subscribers: {
          orderBy: { createdAt: 'asc' },
        },
      },
    })

    if (!audience) {
      return Response.json({ error: 'Audience not found' }, { status: 404 })
    }

    // Create CSV content
    const headers = ['Email', 'Name', 'Tags', 'Consent Status', 'Created At']
    const rows = audience.subscribers.map(subscriber => [
      subscriber.email,
      subscriber.name || '',
      subscriber.tags.join(';'),
      subscriber.consentStatus,
      subscriber.createdAt.toISOString(),
    ])

    const csvContent = [headers, ...rows]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n')

    // Return CSV file
    return new Response(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="${audience.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_subscribers.csv"`,
      },
    })
  } catch (error) {
    console.error('Export subscribers error:', error)
    return Response.json({ error: 'Failed to export subscribers' }, { status: 500 })
  }
}
