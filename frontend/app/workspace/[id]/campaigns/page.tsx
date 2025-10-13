import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client'
import Link from 'next/link'

const prisma = new PrismaClient()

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
        orderBy: { createdAt: 'desc' },
    })

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link href={`/workspace/${params.id}`} className="text-gray-500 hover:text-gray-700">
                                ← Back to {workspace.name}
                            </Link>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-sm text-gray-700">
                                {user.displayName || user.username || user.email}
                            </span>
                            <form action="/logout" method="post">
                                <button
                                    type="submit"
                                    className="text-sm text-gray-500 hover:text-gray-700"
                                >
                                    Logout
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-2xl font-semibold text-gray-900">Email Campaigns</h1>
                            <p className="mt-1 text-sm text-gray-600">
                                Create and manage your email campaigns
                            </p>
                        </div>
                        <Link
                            href={`/workspace/${params.id}/campaigns/new`}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                        >
                            Create Campaign
                        </Link>
                    </div>

                    {campaigns.length === 0 ? (
                        <div className="text-center py-12">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No campaigns</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Get started by creating your first email campaign.
                            </p>
                            <div className="mt-6">
                                <Link
                                    href={`/workspace/${params.id}/campaigns/new`}
                                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                                >
                                    Create Campaign
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white shadow overflow-hidden sm:rounded-md">
                            <ul className="divide-y divide-gray-200">
                                {campaigns.map((campaign) => (
                                    <li key={campaign.id}>
                                        <div className="px-4 py-4 sm:px-6">
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center">
                                                        <p className="text-sm font-medium text-blue-600 truncate">
                                                            {campaign.name}
                                                        </p>
                                                        <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${campaign.status === 'sent'
                                                                ? 'bg-green-100 text-green-800'
                                                                : campaign.status === 'sending'
                                                                    ? 'bg-blue-100 text-blue-800'
                                                                    : campaign.status === 'scheduled'
                                                                        ? 'bg-yellow-100 text-yellow-800'
                                                                        : 'bg-gray-100 text-gray-800'
                                                            }`}>
                                                            {campaign.status}
                                                        </span>
                                                    </div>
                                                    <p className="mt-1 text-sm text-gray-600 truncate">
                                                        Subject: {campaign.subject}
                                                    </p>
                                                    <div className="mt-2 flex items-center text-sm text-gray-500">
                                                        <p>To: {campaign.audience.name}</p>
                                                        <span className="mx-2">•</span>
                                                        <p>{campaign._count.deliveries} recipients</p>
                                                        <span className="mx-2">•</span>
                                                        <p>Created {new Date(campaign.createdAt).toLocaleDateString()}</p>
                                                        {campaign.scheduledAt && (
                                                            <>
                                                                <span className="mx-2">•</span>
                                                                <p>Scheduled for {new Date(campaign.scheduledAt).toLocaleString()}</p>
                                                            </>
                                                        )}
                                                        {campaign.sentAt && (
                                                            <>
                                                                <span className="mx-2">•</span>
                                                                <p>Sent {new Date(campaign.sentAt).toLocaleString()}</p>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-4">
                                                    <Link
                                                        href={`/workspace/${params.id}/campaigns/${campaign.id}`}
                                                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                                                    >
                                                        View
                                                    </Link>
                                                    <Link
                                                        href={`/workspace/${params.id}/campaigns/${campaign.id}/edit`}
                                                        className="text-gray-600 hover:text-gray-900 text-sm font-medium"
                                                    >
                                                        Edit
                                                    </Link>
                                                    {campaign.status === 'draft' && (
                                                        <button className="text-green-600 hover:text-green-900 text-sm font-medium">
                                                            Send Now
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
