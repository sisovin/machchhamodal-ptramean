'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import CampaignScheduling from '@/components/CampaignScheduling'

interface CreateCampaignPageProps {
    params: { id: string }
}

interface Audience {
    id: string
    name: string
    _count: { subscribers: number }
}

export default function CreateCampaignPage({ params }: CreateCampaignPageProps) {
    const [name, setName] = useState('')
    const [subject, setSubject] = useState('')
    const [content, setContent] = useState('')
    const [audienceId, setAudienceId] = useState('')
    const [audiences, setAudiences] = useState<Audience[]>([])
    const [loading, setLoading] = useState(false)
    const [fetchingAudiences, setFetchingAudiences] = useState(true)
    const [error, setError] = useState('')
    const [scheduledAt, setScheduledAt] = useState('')
    const [timezone, setTimezone] = useState('UTC')
    const router = useRouter()

    useEffect(() => {
        fetchAudiences()
    }, [])

    const fetchAudiences = async () => {
        try {
            const response = await fetch(`/workspace/${params.id}/audiences`)
            if (response.ok) {
                const data = await response.json()
                setAudiences(data.audiences || [])
            }
        } catch (error) {
            console.error('Failed to fetch audiences:', error)
        } finally {
            setFetchingAudiences(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const response = await fetch(`/workspace/${params.id}/campaigns`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name,
                    subject,
                    content,
                    audienceId,
                    scheduledAt: scheduledAt || null,
                    timezone,
                }),
            })

            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.error || 'Failed to create campaign')
            }

            const data = await response.json()
            router.push(`/workspace/${params.id}/campaigns/${data.campaign.id}`)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <button
                                onClick={() => router.back()}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ← Back
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="md:grid md:grid-cols-3 md:gap-6">
                        <div className="md:col-span-1">
                            <div className="px-4 sm:px-0">
                                <h1 className="text-2xl font-semibold text-gray-900">Create Campaign</h1>
                                <p className="mt-1 text-sm text-gray-600">
                                    Set up your email campaign details and content.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 md:mt-0 md:col-span-2">
                            <form onSubmit={handleSubmit}>
                                <div className="shadow sm:rounded-md sm:overflow-hidden">
                                    <div className="px-4 py-5 bg-white space-y-6 sm:p-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                                Campaign Name
                                            </label>
                                            <div className="mt-1">
                                                <input
                                                    id="name"
                                                    name="name"
                                                    type="text"
                                                    required
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                                    placeholder="My Newsletter Campaign"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="audience" className="block text-sm font-medium text-gray-700">
                                                Target Audience
                                            </label>
                                            <div className="mt-1">
                                                {fetchingAudiences ? (
                                                    <div className="text-sm text-gray-500">Loading audiences...</div>
                                                ) : (
                                                    <select
                                                        id="audience"
                                                        name="audience"
                                                        required
                                                        value={audienceId}
                                                        onChange={(e) => setAudienceId(e.target.value)}
                                                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                                    >
                                                        <option value="">Select an audience</option>
                                                        {audiences.map((audience) => (
                                                            <option key={audience.id} value={audience.id}>
                                                                {audience.name} ({audience._count.subscribers} subscribers)
                                                            </option>
                                                        ))}
                                                    </select>
                                                )}
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                                                Email Subject
                                            </label>
                                            <div className="mt-1">
                                                <input
                                                    id="subject"
                                                    name="subject"
                                                    type="text"
                                                    required
                                                    value={subject}
                                                    onChange={(e) => setSubject(e.target.value)}
                                                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                                    placeholder="Welcome to our newsletter!"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="content" className="block text-sm font-medium text-gray-700">
                                                Email Content
                                            </label>
                                            <div className="mt-1">
                                                <textarea
                                                    id="content"
                                                    name="content"
                                                    rows={12}
                                                    required
                                                    value={content}
                                                    onChange={(e) => setContent(e.target.value)}
                                                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                                    placeholder="Write your email content here..."
                                                />
                                            </div>
                                            <p className="mt-2 text-sm text-gray-500">
                                                Supports basic HTML and markdown formatting.
                                            </p>
                                        </div>

                                        <CampaignScheduling
                                            scheduledAt={scheduledAt}
                                            timezone={timezone}
                                            onScheduledAtChange={setScheduledAt}
                                            onTimezoneChange={setTimezone}
                                        />
                                    </div>

                                    {error && (
                                        <div className="px-4 py-3 bg-red-50 border-t border-red-200">
                                            <div className="text-red-700 text-sm">{error}</div>
                                        </div>
                                    )}

                                    <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
                                        <button
                                            type="button"
                                            onClick={() => router.back()}
                                            className="mr-3 inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={loading || fetchingAudiences}
                                            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                                        >
                                            {loading ? 'Creating...' : 'Create Campaign'}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
