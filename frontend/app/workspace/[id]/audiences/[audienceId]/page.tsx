import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client'
import Link from 'next/link'

const prisma = new PrismaClient()

interface AudienceDetailPageProps {
    params: { id: string; audienceId: string }
}

export default async function AudienceDetailPage({ params }: AudienceDetailPageProps) {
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

    // Get audience with subscribers
    const audience = await prisma.audience.findFirst({
        where: {
            id: params.audienceId,
            workspaceId: params.id,
        },
        include: {
            subscribers: {
                orderBy: { createdAt: 'desc' },
            },
        },
    })

    if (!audience) {
        redirect(`/workspace/${params.id}/audiences`)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link href={`/workspace/${params.id}/audiences`} className="text-gray-500 hover:text-gray-700">
                                ← Back to Audiences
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
                            <h1 className="text-2xl font-semibold text-gray-900">{audience.name}</h1>
                            <p className="mt-1 text-sm text-gray-600">
                                {audience.subscribers.length} subscribers
                            </p>
                            {audience.tags.length > 0 && (
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {audience.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="flex space-x-3">
                            <Link
                                href={`/workspace/${params.id}/audiences/${params.audienceId}/import`}
                                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Import CSV
                            </Link>
                            <Link
                                href={`/workspace/${params.id}/audiences/${params.audienceId}/add`}
                                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Add Subscriber
                            </Link>
                            <Link
                                href={`/workspace/${params.id}/audiences/${params.audienceId}/bulk`}
                                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Bulk Operations
                            </Link>
                            <a
                                href={`/workspace/${params.id}/audiences/${params.audienceId}/export`}
                                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Export CSV
                            </a>
                            <Link
                                href={`/workspace/${params.id}/audiences/${params.audienceId}/tags`}
                                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Manage Tags
                            </Link>
                            <Link
                                href={`/workspace/${params.id}/audiences/${params.audienceId}/segments`}
                                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Manage Segments
                            </Link>
                            <Link
                                href={`/workspace/${params.id}/audiences/${params.audienceId}/edit`}
                                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Edit Audience
                            </Link>
                        </div>
                    </div>

                    {audience.subscribers.length === 0 ? (
                        <div className="text-center py-12">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No subscribers yet</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Start building your audience by importing subscribers.
                            </p>
                            <div className="mt-6">
                                <Link
                                    href={`/workspace/${params.id}/audiences/${params.audienceId}/import`}
                                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                                >
                                    Import Subscribers
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white shadow overflow-hidden sm:rounded-md">
                            <ul className="divide-y divide-gray-200">
                                {audience.subscribers.map((subscriber) => (
                                    <li key={subscriber.id}>
                                        <div className="px-4 py-4 sm:px-6">
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center">
                                                        <p className="text-sm font-medium text-blue-600 truncate">
                                                            {subscriber.email}
                                                        </p>
                                                        <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${subscriber.consentStatus === 'confirmed'
                                                            ? 'bg-green-100 text-green-800'
                                                            : subscriber.consentStatus === 'pending'
                                                                ? 'bg-yellow-100 text-yellow-800'
                                                                : 'bg-red-100 text-red-800'
                                                            }`}>
                                                            {subscriber.consentStatus}
                                                        </span>
                                                    </div>
                                                    {subscriber.name && (
                                                        <p className="mt-1 text-sm text-gray-600 truncate">
                                                            {subscriber.name}
                                                        </p>
                                                    )}
                                                    <div className="mt-2 flex items-center text-sm text-gray-500">
                                                        <p>Added {new Date(subscriber.createdAt).toLocaleDateString()}</p>
                                                        {subscriber.tags.length > 0 && (
                                                            <span className="ml-4">
                                                                Tags: {subscriber.tags.join(', ')}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-4">
                                                    <Link
                                                        href={`/workspace/${params.id}/audiences/${params.audienceId}/subscribers/${subscriber.id}`}
                                                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                                                    >
                                                        View
                                                    </Link>
                                                    <button className="text-gray-600 hover:text-gray-900 text-sm font-medium">
                                                        Edit
                                                    </button>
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
