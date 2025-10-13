'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface BulkOperationsPageProps {
    params: { id: string; audienceId: string }
}

interface Subscriber {
    id: string
    email: string
    name?: string
    consentStatus: string
    tags: string[]
    createdAt: string
}

export default function BulkOperationsPage({ params }: BulkOperationsPageProps) {
    const [subscribers, setSubscribers] = useState<Subscriber[]>([])
    const [selectedSubscribers, setSelectedSubscribers] = useState<Set<string>>(new Set())
    const [loading, setLoading] = useState(true)
    const [operation, setOperation] = useState('')
    const [operationData, setOperationData] = useState('')
    const [processing, setProcessing] = useState(false)
    const router = useRouter()

    useEffect(() => {
        fetchSubscribers()
    }, [])

    const fetchSubscribers = async () => {
        try {
            const response = await fetch(`/workspace/${params.id}/audiences/${params.audienceId}`)
            if (response.ok) {
                const data = await response.json()
                setSubscribers(data.audience?.subscribers || [])
            }
        } catch (error) {
            console.error('Failed to fetch subscribers:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedSubscribers(new Set(subscribers.map(s => s.id)))
        } else {
            setSelectedSubscribers(new Set())
        }
    }

    const handleSelectSubscriber = (subscriberId: string, checked: boolean) => {
        const newSelected = new Set(selectedSubscribers)
        if (checked) {
            newSelected.add(subscriberId)
        } else {
            newSelected.delete(subscriberId)
        }
        setSelectedSubscribers(newSelected)
    }

    const executeBulkOperation = async () => {
        if (selectedSubscribers.size === 0 || !operation) return

        setProcessing(true)
        try {
            const subscriberIds = Array.from(selectedSubscribers)

            switch (operation) {
                case 'delete':
                    if (!confirm(`Delete ${subscriberIds.length} subscribers? This action cannot be undone.`)) {
                        return
                    }
                    // Implement delete operation
                    break

                case 'update_tags':
                    // Implement tag update operation
                    break

                case 'update_consent':
                    // Implement consent update operation
                    break

                case 'export':
                    // Trigger export for selected subscribers
                    break
            }

            // Refresh the list
            await fetchSubscribers()
            setSelectedSubscribers(new Set())
            setOperation('')
            setOperationData('')
        } catch (error) {
            console.error('Bulk operation failed:', error)
        } finally {
            setProcessing(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading subscribers...</p>
                </div>
            </div>
        )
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

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-2xl font-semibold text-gray-900">Bulk Operations</h1>
                            <p className="mt-1 text-sm text-gray-600">
                                Select subscribers and perform bulk actions
                            </p>
                        </div>
                        {selectedSubscribers.size > 0 && (
                            <div className="flex items-center space-x-4">
                                <span className="text-sm text-gray-600">
                                    {selectedSubscribers.size} selected
                                </span>
                                <select
                                    value={operation}
                                    onChange={(e) => setOperation(e.target.value)}
                                    className="block w-48 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                >
                                    <option value="">Choose operation...</option>
                                    <option value="update_tags">Update Tags</option>
                                    <option value="update_consent">Update Consent</option>
                                    <option value="export">Export Selected</option>
                                    <option value="delete">Delete Selected</option>
                                </select>
                                {operation && (
                                    <div className="flex items-center space-x-2">
                                        {operation === 'update_tags' && (
                                            <input
                                                type="text"
                                                placeholder="Add tags (comma-separated)"
                                                value={operationData}
                                                onChange={(e) => setOperationData(e.target.value)}
                                                className="block w-48 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            />
                                        )}
                                        {operation === 'update_consent' && (
                                            <select
                                                value={operationData}
                                                onChange={(e) => setOperationData(e.target.value)}
                                                className="block w-48 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            >
                                                <option value="">Select status...</option>
                                                <option value="confirmed">Confirmed</option>
                                                <option value="unsubscribed">Unsubscribed</option>
                                            </select>
                                        )}
                                        <button
                                            onClick={executeBulkOperation}
                                            disabled={processing}
                                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                                        >
                                            {processing ? 'Processing...' : 'Execute'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="bg-white shadow overflow-hidden sm:rounded-md">
                        <div className="px-4 py-3 border-b border-gray-200">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={selectedSubscribers.size === subscribers.length && subscribers.length > 0}
                                    onChange={(e) => handleSelectAll(e.target.checked)}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <span className="ml-3 text-sm font-medium text-gray-900">Select All</span>
                            </div>
                        </div>

                        <ul className="divide-y divide-gray-200">
                            {subscribers.map((subscriber) => (
                                <li key={subscriber.id}>
                                    <div className="px-4 py-4 sm:px-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedSubscribers.has(subscriber.id)}
                                                    onChange={(e) => handleSelectSubscriber(subscriber.id, e.target.checked)}
                                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mr-4"
                                                />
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
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </main>
        </div>
    )
}
