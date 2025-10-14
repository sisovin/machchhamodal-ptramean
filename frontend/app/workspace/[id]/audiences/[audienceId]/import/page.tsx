'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'

interface ImportSubscribersPageProps {
  params: { id: string; audienceId: string }
}

interface ImportResult {
  subscribers?: Array<{ email: string; name?: string }>
  error?: string
  message?: string
  results?: Array<{
    email: string
    status: 'created' | 'updated' | 'error'
    id?: string
    error?: string
  }>
}

export default function ImportSubscribersPage({ params }: ImportSubscribersPageProps) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [results, setResults] = useState<ImportResult | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (!selectedFile.name.toLowerCase().endsWith('.csv')) {
        setError('Please select a CSV file')
        return
      }
      setFile(selectedFile)
      setError('')
    }
  }

  const parseCSV = (csvText: string): Array<{ email: string; name?: string; tags?: string }> => {
    const lines = csvText.split('\n').filter(line => line.trim())
    if (lines.length < 2) return []

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase())
    const emailIndex = headers.indexOf('email')
    const nameIndex = headers.indexOf('name')
    const tagsIndex = headers.indexOf('tags')

    if (emailIndex === -1) {
      throw new Error('CSV must contain an "email" column')
    }

    return lines.slice(1).map(line => {
      const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''))
      const subscriber: {
        email: string
        name?: string
        tags?: string[]
      } = {
        email: values[emailIndex]?.toLowerCase().trim(),
      }

      if (nameIndex !== -1 && values[nameIndex]) {
        subscriber.name = values[nameIndex]
      }

      if (tagsIndex !== -1 && values[tagsIndex]) {
        subscriber.tags = values[tagsIndex].split(';').map((tag: string) => tag.trim()).filter((tag: string) => tag)
      }

      return subscriber
    }).filter(sub => sub.email && sub.email.includes('@'))
  }

  const handleUpload = async () => {
    if (!file) return

    setLoading(true)
    setError('')
    setResults(null)

    try {
      const text = await file.text()
      const subscribers = parseCSV(text)

      if (subscribers.length === 0) {
        throw new Error('No valid subscribers found in CSV')
      }

      const response = await fetch(`/api/workspaces/${params.id}/subscribers/import`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          audienceId: params.audienceId,
          subscribers,
        }),
      })

      const data = await response.json() as { subscribers?: Array<{ email: string; name?: string }>; error?: string }

      if (!response.ok) {
        throw new Error(data.error || 'Import failed')
      }

      setResults(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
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

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="max-w-md mx-auto">
            <h1 className="text-2xl font-semibold text-gray-900 mb-6">Import Subscribers</h1>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CSV File
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="flex text-sm text-gray-600">
                      <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                        <span>Upload a CSV file</span>
                        <input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          accept=".csv"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">
                      CSV with columns: email, name (optional), tags (optional, semicolon-separated)
                    </p>
                  </div>
                </div>
                {file && (
                  <p className="mt-2 text-sm text-gray-600">
                    Selected: {file.name}
                  </p>
                )}
              </div>

              {error && (
                <div className="text-red-600 text-sm">{error}</div>
              )}

              <div>
                <button
                  onClick={handleUpload}
                  disabled={!file || loading}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  {loading ? 'Importing...' : 'Import Subscribers'}
                </button>
              </div>

              {results && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-md">
                  <h3 className="text-sm font-medium text-green-800 mb-2">Import Complete</h3>
                  <p className="text-sm text-green-700">{results.message}</p>
                  <div className="mt-2 text-xs text-green-600">
                    <p>Created: {results.results?.filter((r) => r.status === 'created').length || 0}</p>
                    <p>Updated: {results.results?.filter((r) => r.status === 'updated').length || 0}</p>
                    <p>Errors: {results.results?.filter((r) => r.status === 'error').length || 0}</p>
                  </div>
                  <button
                    onClick={() => router.push(`/workspace/${params.id}/audiences/${params.audienceId}`)}
                    className="mt-3 text-sm text-green-800 underline"
                  >
                    View Audience →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
