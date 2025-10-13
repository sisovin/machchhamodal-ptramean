import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client'
import Link from 'next/link'

const prisma = new PrismaClient()

interface AudienceSegmentsPageProps {
    params: { id: string; audienceId: string }
}

export default async function AudienceSegmentsPage({ params }: AudienceSegmentsPageProps) {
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

    // Get audience
    const audience = await prisma.audience.findFirst({
        where: {
            id: params.audienceId,
            workspaceId: params.id,
        },
    })

    if (!audience) {
        redirect(`/workspace/${params.id}/audiences`)
    }

    // For now, we'll create dynamic segments based on tags
    // In a full implementation, this would be stored in a Segment model
    const allTags = new Set<string>()
    const subscribers = await prisma.subscriber.findMany({
        where: { audienceId: params.audienceId },
    })

    subscribers.forEach(subscriber => {
        subscriber.tags.forEach(tag => allTags.add(tag))
    })

    const segments = Array.from(allTags).map(tag => {
        const count = subscribers.filter(sub => sub.tags.includes(tag)).length
        return {
            id: `tag_${tag}`,
            name: `Subscribers with tag: ${tag}`,
            rule: `Has tag "${tag}"`,
            count,
            type: 'tag',
        }
    })

    // Add some predefined segments
    segments.unshift(
        {
            id: 'all',
            name: 'All Subscribers',
            rule: 'All subscribers in audience',
            count: subscribers.length,
            type: 'all',
        },
        {
            id: 'confirmed',
            name: 'Confirmed Subscribers',
            rule: 'Consent status is confirmed',
            count: subscribers.filter(s => s.consentStatus === 'confirmed').length,
            type: 'consent',
        },
        {
            id: 'pending',
            name: 'Pending Confirmation',
            rule: 'Consent status is pending',
            count: subscribers.filter(s => s.consentStatus === 'pending').length,
            type: 'consent',
        }
    )

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link href={`/workspace/${params.id}/audiences/${params.audienceId}`} className="text-gray-500 hover:text-gray-700">
                                ← Back to {audience.name}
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
                            <h1 className="text-2xl font-semibold text-gray-900">Segments</h1>
                            <p className="mt-1 text-sm text-gray-600">
                                Create and manage subscriber segments for targeted campaigns
                            </p>
                        </div>
                        <Link
                            href={`/workspace/${params.id}/audiences/${params.audienceId}/segments/new`}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                        >
                            Create Segment
                        </Link>
                    </div>

                    {segments.length === 0 ? (
                        <div className="text-center py-12">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 7V3a2 2 0 012-2z" />
                            </svg>
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No segments</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Segments will be created automatically based on your subscriber data.
                            </p>
                        </div>
                    ) : (
                        <div className="bg-white shadow overflow-hidden sm:rounded-md">
                            <ul className="divide-y divide-gray-200">
                                {segments.map((segment) => (
                                    <li key={segment.id}>
                                        <div className="px-4 py-4 sm:px-6">
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center">
                                                        <p className="text-sm font-medium text-blue-600 truncate">
                                                            {segment.name}
                                                        </p>
                                                        <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                            {segment.count} subscribers
                                                        </span>
                                                    </div>
                                                    <div className="mt-2 flex items-center text-sm text-gray-500">
                                                        <p>Rule: {segment.rule}</p>
                                                        <span className="ml-4 capitalize px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">
                                                            {segment.type}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-4">
                                                    <Link
                                                        href={`/workspace/${params.id}/audiences/${params.audienceId}/segments/${segment.id}`}
                                                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                                                    >
                                                        View
                                                    </Link>
                                                    {segment.type !== 'all' && segment.type !== 'consent' && (
                                                        <button className="text-gray-600 hover:text-gray-900 text-sm font-medium">
                                                            Edit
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
