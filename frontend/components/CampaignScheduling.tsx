'use client'

import { useState } from 'react'

interface CampaignSchedulingProps {
    scheduledAt: string
    timezone: string
    onScheduledAtChange: (date: string) => void
    onTimezoneChange: (timezone: string) => void
}

const timezones = [
    { value: 'UTC', label: 'UTC' },
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'London (GMT/BST)' },
    { value: 'Europe/Paris', label: 'Paris (CET/CEST)' },
    { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
    { value: 'Asia/Shanghai', label: 'Shanghai (CST)' },
    { value: 'Australia/Sydney', label: 'Sydney (AEDT/AEST)' },
]

export default function CampaignScheduling({
    scheduledAt,
    timezone,
    onScheduledAtChange,
    onTimezoneChange,
}: CampaignSchedulingProps) {
    const [sendNow, setSendNow] = useState(!scheduledAt)

    const handleSendNowChange = (checked: boolean) => {
        setSendNow(checked)
        if (checked) {
            onScheduledAtChange('')
        }
    }

    const handleDateTimeChange = (value: string) => {
        onScheduledAtChange(value)
    }

    // Get minimum date/time (now + 5 minutes)
    const getMinDateTime = () => {
        const now = new Date()
        now.setMinutes(now.getMinutes() + 5)
        return now.toISOString().slice(0, 16) // Format for datetime-local input
    }

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Send Timing
                </label>

                <div className="space-y-3">
                    <div className="flex items-center">
                        <input
                            id="sendNow"
                            name="sendNow"
                            type="radio"
                            checked={sendNow}
                            onChange={() => handleSendNowChange(true)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <label htmlFor="sendNow" className="ml-2 block text-sm text-gray-900">
                            Send immediately after creation
                        </label>
                    </div>

                    <div className="flex items-center">
                        <input
                            id="schedule"
                            name="sendNow"
                            type="radio"
                            checked={!sendNow}
                            onChange={() => handleSendNowChange(false)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <label htmlFor="schedule" className="ml-2 block text-sm text-gray-900">
                            Schedule for later
                        </label>
                    </div>
                </div>
            </div>

            {!sendNow && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="scheduledAt" className="block text-sm font-medium text-gray-700">
                            Date & Time
                        </label>
                        <div className="mt-1">
                            <input
                                id="scheduledAt"
                                name="scheduledAt"
                                type="datetime-local"
                                required={!sendNow}
                                value={scheduledAt}
                                onChange={(e) => handleDateTimeChange(e.target.value)}
                                min={getMinDateTime()}
                                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                            />
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                            Must be at least 5 minutes from now
                        </p>
                    </div>

                    <div>
                        <label htmlFor="timezone" className="block text-sm font-medium text-gray-700">
                            Timezone
                        </label>
                        <div className="mt-1">
                            <select
                                id="timezone"
                                name="timezone"
                                value={timezone}
                                onChange={(e) => onTimezoneChange(e.target.value)}
                                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                            >
                                {timezones.map((tz) => (
                                    <option key={tz.value} value={tz.value}>
                                        {tz.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            )}

            {!sendNow && scheduledAt && (
                <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-blue-800">
                                Campaign Scheduled
                            </h3>
                            <div className="mt-1 text-sm text-blue-700">
                                <p>
                                    This campaign will be sent on{' '}
                                    {new Date(scheduledAt).toLocaleString('en-US', {
                                        timeZone: timezone,
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: 'numeric',
                                        minute: '2-digit',
                                    })}
                                    {' '}({timezone})
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
