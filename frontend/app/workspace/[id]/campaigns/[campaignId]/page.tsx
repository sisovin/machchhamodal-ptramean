import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client'
import Link from 'next/link'

const prisma = new PrismaClient()

interface CampaignDetailPageProps {
    params: { id: string; campaignId: string }
}

export default async function CampaignDetailPage({ params }: CampaignDetailPageProps) {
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
    })

    if (!membership) {
        redirect('/workspace/setup')
    }

    // Get campaign with analytics
    const campaign = await prisma.campaign.findFirst({
        where: {
            id: params.campaignId,
            workspaceId: params.id,
        },
        include: {
            audience: true,
            deliveries: {
                include: {
                    subscriber: true,
                },
            },
        },
    })

    if (!campaign) {
        redirect(`/workspace/${params.id}/campaigns`)
    }

    // Calculate analytics
    const totalDeliveries = campaign.deliveries.length
    const sent = campaign.deliveries.filter(d => d.status === 'sent' || d.status === 'delivered').length
    const delivered = campaign.deliveries.filter(d => d.status === 'delivered').length
    const opened = campaign.deliveries.filter(d => d.openedAt).length
    const clicked = campaign.deliveries.filter(d => d.clickedAt).length
    const bounced = campaign.deliveries.filter(d => d.status === 'bounced').length
    const unsubscribed = campaign.deliveries.filter(d => d.status === 'unsubscribed').length
    const complained = campaign.deliveries.filter(d => d.status === 'complained').length

    const openRate = sent > 0 ? ((opened / sent) * 100).toFixed(1) : '0.0'
    const clickRate = sent > 0 ? ((clicked / sent) * 100).toFixed(1) : '0.0'
    const bounceRate = totalDeliveries > 0 ? ((bounced / totalDeliveries) * 100).toFixed(1) : '0.0'

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link href={`/workspace/${params.id}/campaigns`} className="text-gray-500 hover:text-gray-700">
                                ← Back to Campaigns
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
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h1 className="text-2xl font-semibold text-gray-900">{campaign.name}</h1>
                            <p className="mt-1 text-sm text-gray-600">Subject: {campaign.subject}</p>
                            <div className="mt-2 flex items-center space-x-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${campaign.status === 'sent'
                                        ? 'bg-green-100 text-green-800'
                                        : campaign.status === 'sending'
                                            ? 'bg-blue-100 text-blue-800'
                                            : campaign.status === 'scheduled'
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : 'bg-gray-100 text-gray-800'
                                    }`}>
                                    {campaign.status}
                                </span>
                                <span className="text-sm text-gray-500">
                                    To: {campaign.audience.name}
                                </span>
                            </div>
                        </div>
                        <div className="flex space-x-3">
                            {campaign.status === 'draft' && (
                                <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                                    Send Now
                                </button>
                            )}
                            <Link
                                href={`/workspace/${params.id}/campaigns/${params.campaignId}/edit`}
                                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Edit
                            </Link>
                        </div>
                    </div>

                    {/* Analytics Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Sent
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {sent}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Opens
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {opened} <span className="text-sm text-gray-500">({openRate}%)</span>
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                        </svg>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Clicks
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {clicked} <span className="text-sm text-gray-500">({clickRate}%)</span>
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                        </svg>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Bounces
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {bounced} <span className="text-sm text-gray-500">({bounceRate}%)</span>
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Campaign Content Preview */}
                    <div className="bg-white shadow rounded-lg mb-8">
                        <div className="px-4 py-5 sm:p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Campaign Content</h3>
                            <div className="bg-gray-50 p-4 rounded-md">
                                <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: campaign.content }} />
                            </div>
                        </div>
                    </div>

                    {/* Delivery Status Table */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Delivery Status</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Subscriber
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Status
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Sent
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Opened
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Clicked
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {campaign.deliveries.slice(0, 10).map((delivery) => (
                                            <tr key={delivery.id}>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {delivery.subscriber.email}
                                                    </div>
                                                    {delivery.subscriber.name && (
                                                        <div className="text-sm text-gray-500">
                                                            {delivery.subscriber.name}
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${delivery.status === 'delivered'
                                                            ? 'bg-green-100 text-green-800'
                                                            : delivery.status === 'opened'
                                                                ? 'bg-blue-100 text-blue-800'
                                                                : delivery.status === 'clicked'
                                                                    ? 'bg-purple-100 text-purple-800'
                                                                    : delivery.status === 'bounced'
                                                                        ? 'bg-red-100 text-red-800'
                                                                        : 'bg-gray-100 text-gray-800'
                                                        }`}>
                                                        {delivery.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {delivery.sentAt ? new Date(delivery.sentAt).toLocaleString() : '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {delivery.openedAt ? new Date(delivery.openedAt).toLocaleString() : '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {delivery.clickedAt ? new Date(delivery.clickedAt).toLocaleString() : '-'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                {campaign.deliveries.length > 10 && (
                                    <div className="px-6 py-3 bg-gray-50 text-center">
                                        <span className="text-sm text-gray-500">
                                            Showing 10 of {campaign.deliveries.length} deliveries
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
