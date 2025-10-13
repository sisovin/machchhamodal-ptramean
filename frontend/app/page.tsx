import React from 'react'

export default function Home() {
    return (
        <main className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
                <div className="p-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Machchhamodal Ptramean</h1>
                    <p className="text-gray-600 mb-6">Turn subscribers into loyal audiences with powerful tools.</p>

                    <div className="space-y-3">
                        <a
                            href="/login"
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Sign In
                        </a>
                        <a
                            href="/register"
                            className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Create Account
                        </a>
                    </div>
                </div>
            </div>
        </main>
    )
}
