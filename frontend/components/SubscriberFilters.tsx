'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { ArrowUpDown, Search, X } from 'lucide-react'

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

    const hasActiveFilters = searchTerm || consentFilter || tagFilter

    return (
        <div className="bg-white px-4 py-3 border-b border-gray-200">
            <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4 md:items-center">
                {/* Search */}
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                        type="text"
                        placeholder="Search subscribers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                    />
                </div>

                {/* Consent Filter */}
                <div className="w-full md:w-48">
                    <Select value={consentFilter} onValueChange={setConsentFilter}>
                        <SelectTrigger>
                            <SelectValue placeholder="All Consent Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="">All Consent Status</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="unsubscribed">Unsubscribed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Tag Filter */}
                <div className="w-full md:w-48">
                    <Select value={tagFilter} onValueChange={setTagFilter}>
                        <SelectTrigger>
                            <SelectValue placeholder="All Tags" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="">All Tags</SelectItem>
                            {uniqueTags.map(tag => (
                                <SelectItem key={tag} value={tag}>{tag}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Sort */}
                <div className="w-full md:w-48">
                    <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger>
                            <SelectValue placeholder="Sort by Date" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="createdAt">Sort by Date</SelectItem>
                            <SelectItem value="email">Sort by Email</SelectItem>
                            <SelectItem value="name">Sort by Name</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Sort Order */}
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                    className="shrink-0"
                >
                    <ArrowUpDown className="h-4 w-4" />
                </Button>

                {/* Clear Filters */}
                {hasActiveFilters && (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={clearFilters}
                        className="shrink-0"
                    >
                        <X className="h-4 w-4 mr-2" />
                        Clear
                    </Button>
                )}
            </div>

            {/* Results summary */}
            <div className="mt-3 text-sm text-gray-600">
                Showing {filteredSubscribers.length} of {subscribers.length} subscribers
                {hasActiveFilters && (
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
