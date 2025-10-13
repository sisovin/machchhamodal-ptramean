'use client'

import { useState, useMemo } from 'react'

interface Subscriber {
    id: string
    email: string
    name?: string
    consentStatus: string
    tags: string[]
    createdAt: string
}

interface SubscriberFiltersProps {
    subscribers: Subscriber[]
    onFilteredSubscribersChange: (filtered: Subscriber[]) => void
}

export default function SubscriberFilters({ subscribers, onFilteredSubscribersChange }: SubscriberFiltersProps) {
    const [searchTerm, setSearchTerm] = useState('')
    const [consentFilter, setConsentFilter] = useState('')
    const [tagFilter, setTagFilter] = useState('')
    const [sortBy, setSortBy] = useState('createdAt')
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

    // Get unique tags for filter dropdown
    const uniqueTags = useMemo(() => {
        const tags = new Set<string>()
        subscribers.forEach(sub => sub.tags.forEach(tag => tags.add(tag)))
        return Array.from(tags).sort()
    }, [subscribers])

    // Filter and sort subscribers
    const filteredSubscribers = useMemo(() => {
        const filtered = subscribers.filter(subscriber => {
            // Search filter
            if (searchTerm) {
                const searchLower = searchTerm.toLowerCase()
                const matchesSearch =
                    subscriber.email.toLowerCase().includes(searchLower) ||
                    (subscriber.name && subscriber.name.toLowerCase().includes(searchLower)) ||
                    subscriber.tags.some(tag => tag.toLowerCase().includes(searchLower))
                if (!matchesSearch) return false
            }

            // Consent filter
            if (consentFilter && subscriber.consentStatus !== consentFilter) {
                return false
            }

            // Tag filter
            if (tagFilter && !subscriber.tags.includes(tagFilter)) {
                return false
            }

            return true
        })

        // Sort
        filtered.sort((a, b) => {
            let aValue: string | number, bValue: string | number

            switch (sortBy) {
                case 'email':
                    aValue = a.email.toLowerCase()
                    bValue = b.email.toLowerCase()
                    break
                case 'name':
                    aValue = (a.name || '').toLowerCase()
                    bValue = (b.name || '').toLowerCase()
                    break
                case 'createdAt':
                    aValue = new Date(a.createdAt).getTime()
                    bValue = new Date(b.createdAt).getTime()
                    break
                default:
                    aValue = a.email.toLowerCase()
                    bValue = b.email.toLowerCase()
            }

            if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1
            if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1
            return 0
        })

        return filtered
    }, [subscribers, searchTerm, consentFilter, tagFilter, sortBy, sortOrder])

    // Update parent component when filtered subscribers change
    useMemo(() => {
        onFilteredSubscribersChange(filteredSubscribers)
    }, [filteredSubscribers, onFilteredSubscribersChange])

    const clearFilters = () => {
        setSearchTerm('')
        setConsentFilter('')
        setTagFilter('')
        setSortBy('createdAt')
        setSortOrder('desc')
    }

    return (
        <div className="bg-white px-4 py-3 border-b border-gray-200">
            <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4 md:items-center">
                {/* Search */}
                <div className="flex-1">
                    <input
                        type="text"
                        placeholder="Search subscribers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                </div>

                {/* Consent Filter */}
                <div className="w-full md:w-48">
                    <select
                        value={consentFilter}
                        onChange={(e) => setConsentFilter(e.target.value)}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    >
                        <option value="">All Consent Status</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="pending">Pending</option>
                        <option value="unsubscribed">Unsubscribed</option>
                    </select>
                </div>

                {/* Tag Filter */}
                <div className="w-full md:w-48">
                    <select
                        value={tagFilter}
                        onChange={(e) => setTagFilter(e.target.value)}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    >
                        <option value="">All Tags</option>
                        {uniqueTags.map(tag => (
                            <option key={tag} value={tag}>{tag}</option>
                        ))}
                    </select>
                </div>

                {/* Sort */}
                <div className="w-full md:w-48">
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    >
                        <option value="createdAt">Sort by Date</option>
                        <option value="email">Sort by Email</option>
                        <option value="name">Sort by Name</option>
                    </select>
                </div>

                {/* Sort Order */}
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                        className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                    >
                        {sortOrder === 'asc' ? '↑' : '↓'}
                    </button>
                </div>

                {/* Clear Filters */}
                <div>
                    <button
                        onClick={clearFilters}
                        className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                    >
                        Clear
                    </button>
                </div>
            </div>

            {/* Results summary */}
            <div className="mt-3 text-sm text-gray-600">
                Showing {filteredSubscribers.length} of {subscribers.length} subscribers
                {(searchTerm || consentFilter || tagFilter) && (
                    <span className="ml-2">
                        (filtered from {searchTerm && `search "${searchTerm}"`}
                        {consentFilter && `, consent: ${consentFilter}`}
                        {tagFilter && `, tag: ${tagFilter}`})
                    </span>
                )}
            </div>
        </div>
    )
}
