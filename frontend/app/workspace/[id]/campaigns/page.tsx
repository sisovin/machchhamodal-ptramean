import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { revalidatePath } from 'next/cache'
import { Mail, Plus, ArrowLeft, Calendar, Users, Send } from 'lucide-react'

const prisma = new PrismaClient()

async function createCampaign(formData: FormData, workspaceId: string) {
    'use server'

    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        throw new Error('Not authenticated')
    }

    const user = await getUserFromToken(accessToken)

    if (!user) {
        throw new Error('Invalid token')
    }

    // Check if user is member of workspace
    const membership = await prisma.workspaceMember.findFirst({
        where: {
            userId: user.id,
            workspaceId: workspaceId,
        },
    })

    if (!membership) {
        throw new Error('Access denied')
    }

    const name = formData.get('name') as string
    const subject = formData.get('subject') as string
    const content = formData.get('content') as string
    const audienceId = formData.get('audienceId') as string
    const scheduledAt = formData.get('scheduledAt') as string
    const timezone = formData.get('timezone') as string

    if (!name || !subject || !content || !audienceId) {
        throw new Error('All fields are required')
    }

    // Verify audience belongs to workspace
    const audience = await prisma.audience.findFirst({
        where: {
            id: audienceId,
            workspaceId: workspaceId,
        },
    })

    if (!audience) {
        throw new Error('Audience not found')
    }

    // Create campaign
    await prisma.campaign.create({
        data: {
            name: name.trim(),
            subject: subject.trim(),
            content: content.trim(),
            audienceId: audienceId,
            workspaceId: workspaceId,
            scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
            timezone: timezone || 'UTC',
            status: scheduledAt ? 'scheduled' : 'draft',
        },
    })

    revalidatePath(`/workspace/${workspaceId}/campaigns`)
}

interface WorkspaceCampaignsPageProps {
    params: { id: string }
}

export default async function WorkspaceCampaignsPage({ params }: WorkspaceCampaignsPageProps) {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        redirect('/login')
    }

    const user = await getUserFromToken(accessToken)

    if (!user) {
        redirect('/login')
    }

    // Check if user is member of workspace
    const membership = await prisma.workspaceMember.findFirst({
        where: {
            userId: user.id,
            workspaceId: params.id,
        },
        include: { workspace: true },
    })

    if (!membership) {
        redirect('/workspace/setup')
    }

    const workspace = membership.workspace

    // Get campaigns for this workspace
    const campaigns = await prisma.campaign.findMany({
        where: { workspaceId: params.id },
        include: {
            audience: true,
            _count: {
                select: { deliveries: true }
            }
        },
        orderBy: { createdAt: 'desc' }
    })

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-3">
                            <Button asChild variant="ghost" size="sm">
                                <Link href={`/workspace/${params.id}`}>
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to Workspace
                                </Link>
                            </Button>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                <Mail className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">Campaigns</h1>
                                <p className="text-sm text-gray-500">{workspace.name}</p>
                            </div>
                        </div>
                        <Button asChild className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                            <Link href={`/workspace/${params.id}/campaigns/new`}>
                                <Plus className="w-4 h-4 mr-2" />
                                New Campaign
                            </Link>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {campaigns.length === 0 ? (
                    /* Empty State */
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Mail className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">No campaigns yet</h2>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Create your first email campaign to start engaging with your audience.
                        </p>
                        <Button asChild size="lg" className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                            <Link href={`/workspace/${params.id}/campaigns/new`}>
                                <Plus className="w-5 h-5 mr-2" />
                                Create Your First Campaign
                            </Link>
                        </Button>
                    </div>
                ) : (
                    /* Campaigns List */
                    <div className="bg-white shadow overflow-hidden sm:rounded-md">
                        <ul className="divide-y divide-gray-200">
                            {campaigns.map((campaign) => (
                                <li key={campaign.id}>
                                    <div className="px-4 py-4 sm:px-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0">
                                                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                                        <Mail className="w-5 h-5 text-white" />
                                                    </div>
                                                </div>
                                                <div className="ml-4">
                                                    <div className="flex items-center space-x-2">
                                                        <p className="text-sm font-medium text-gray-900">{campaign.name}</p>
                                                        <Badge variant={campaign.status === 'sent' ? 'default' : campaign.status === 'scheduled' ? 'secondary' : 'outline'}>
                                                            {campaign.status}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-sm text-gray-500">{campaign.subject}</p>
                                                    <div className="flex items-center space-x-4 mt-1">
                                                        <div className="flex items-center text-sm text-gray-500">
                                                            <Users className="w-4 h-4 mr-1" />
                                                            {campaign.audience.name}
                                                        </div>
                                                        <div className="flex items-center text-sm text-gray-500">
                                                            <Send className="w-4 h-4 mr-1" />
                                                            {campaign._count.deliveries} sent
                                                        </div>
                                                        {campaign.scheduledAt && (
                                                            <div className="flex items-center text-sm text-gray-500">
                                                                <Calendar className="w-4 h-4 mr-1" />
                                                                {new Date(campaign.scheduledAt).toLocaleDateString()}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Button asChild variant="outline" size="sm">
                                                    <Link href={`/workspace/${params.id}/campaigns/${campaign.id}`}>
                                                        View
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </main>
        </div>
    )
}
