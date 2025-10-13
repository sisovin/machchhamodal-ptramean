import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client'
import Link from 'next/link'

const prisma = new PrismaClient()

interface SubscriberDetailPageProps {
    params: { id: string; audienceId: string; subscriberId: string }
}

export default async function SubscriberDetailPage({ params }: SubscriberDetailPageProps) {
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

    // Get subscriber with audience info
    const subscriber = await prisma.subscriber.findFirst({
        where: {
            id: params.subscriberId,
            audienceId: params.audienceId,
        },
        include: {
            audience: true,
        },
    })

    if (!subscriber) {
        redirect(`/workspace/${params.id}/audiences/${params.audienceId}`)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link href={`/workspace/${params.id}/audiences/${params.audienceId}`} className="text-gray-500 hover:text-gray-700">
                                ← Back to {subscriber.audience.name}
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
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-2xl font-semibold text-gray-900">{subscriber.name || 'Unnamed Subscriber'}</h1>
                                    <p className="text-gray-600">{subscriber.email}</p>
                                </div>
                                <div className="flex space-x-3">
                                    <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                                        Edit
                                    </button>
                                    <button className="inline-flex items-center px-4 py-2 border border-red-300 text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50">
                                        Delete
                                    </button>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-4">Subscriber Details</h3>
                                    <dl className="space-y-3">
                                        <div>
                                            <dt className="text-sm font-medium text-gray-500">Email</dt>
                                            <dd className="text-sm text-gray-900">{subscriber.email}</dd>
                                        </div>
                                        <div>
                                            <dt className="text-sm font-medium text-gray-500">Name</dt>
                                            <dd className="text-sm text-gray-900">{subscriber.name || 'Not provided'}</dd>
                                        </div>
                                        <div>
                                            <dt className="text-sm font-medium text-gray-500">Consent Status</dt>
                                            <dd className="text-sm">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${subscriber.consentStatus === 'confirmed'
                                                        ? 'bg-green-100 text-green-800'
                                                        : subscriber.consentStatus === 'pending'
                                                            ? 'bg-yellow-100 text-yellow-800'
                                                            : 'bg-red-100 text-red-800'
                                                    }`}>
                                                    {subscriber.consentStatus}
                                                </span>
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-sm font-medium text-gray-500">Source</dt>
                                            <dd className="text-sm text-gray-900">{subscriber.source || 'Not specified'}</dd>
                                        </div>
                                        <div>
                                            <dt className="text-sm font-medium text-gray-500">Joined</dt>
                                            <dd className="text-sm text-gray-900">{new Date(subscriber.createdAt).toLocaleDateString()}</dd>
                                        </div>
                                    </dl>
                                </div>

                                <div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-4">Tags</h3>
                                    {subscriber.tags.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {subscriber.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-gray-500">No tags assigned</p>
                                    )}

                                    <h3 className="text-lg font-medium text-gray-900 mt-6 mb-4">Custom Fields</h3>
                                    {subscriber.customFields ? (
                                        <pre className="text-sm text-gray-900 bg-gray-50 p-3 rounded-md overflow-x-auto">
                                            {JSON.stringify(subscriber.customFields, null, 2)}
                                        </pre>
                                    ) : (
                                        <p className="text-sm text-gray-500">No custom fields</p>
                                    )}
                                </div>
                            </div>

                            <div className="mt-8">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Activity Timeline</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start space-x-3">
                                        <div className="flex-shrink-0">
                                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                                <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm text-gray-900">Subscriber added to audience</p>
                                            <p className="text-xs text-gray-500">{new Date(subscriber.createdAt).toLocaleString()}</p>
                                        </div>
                                    </div>
                                    {/* Add more activity items here as the system grows */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
