import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { PrismaClient } from '@prisma/client'
import {
    ArrowLeft,
    Building2,
    Users,
    Mail,
    BarChart3,
    Settings,
    CheckCircle,
    ArrowRight,
    Sparkles,
    Plus,
    BookOpen
} from 'lucide-react'

const prisma = new PrismaClient()

export default async function WorkspaceSetupPage() {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        redirect('/login')
    }

    const user = await getUserFromToken(accessToken)

    if (!user) {
        redirect('/login')
    }

    // Get user's workspaces
    const workspaces = await prisma.workspace.findMany({
        where: {
            members: {
                some: {
                    userId: user.id
                }
            }
        },
        select: {
            id: true,
            name: true,
            createdAt: true,
            _count: {
                select: {
                    audiences: true,
                    campaigns: true,
                }
            }
        },
        orderBy: { createdAt: 'desc' }
    })

    // If user has workspaces, redirect to the first one
    if (workspaces.length > 0) {
        redirect(`/workspace/${workspaces[0].id}`)
    }

    const setupSteps = [
        {
            id: 'workspace',
            title: 'Create Workspace',
            description: 'Set up your first workspace',
            completed: false,
            icon: Building2
        },
        {
            id: 'audience',
            title: 'Import Audience',
            description: 'Add your subscribers',
            completed: false,
            icon: Users
        },
        {
            id: 'campaign',
            title: 'Create Campaign',
            description: 'Send your first newsletter',
            completed: false,
            icon: Mail
        },
        {
            id: 'analytics',
            title: 'View Analytics',
            description: 'Track your performance',
            completed: false,
            icon: BarChart3
        }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-3">
                            <Button asChild variant="ghost" size="sm">
                                <Link href="/workspace">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to Workspaces
                                </Link>
                            </Button>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">Workspace Setup</h1>
                                <p className="text-sm text-gray-500">Get started with your newsletter platform</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* Welcome Section */}
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Sparkles className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Welcome to Machchhamodal Ptramean!
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Let&apos;s get you set up with your first workspace. We&apos;ll guide you through creating your newsletter platform in just a few simple steps.
                    </p>
                </div>

                {/* Setup Progress */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <Settings className="w-5 h-5 mr-2" />
                            Setup Progress
                        </CardTitle>
                        <CardDescription>
                            Complete these steps to get your newsletter platform up and running
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between text-sm text-gray-600">
                                <span>Progress</span>
                                <span>0 of 4 completed</span>
                            </div>
                            <Progress value={0} className="w-full" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                            {setupSteps.map((step, index) => (
                                <div key={step.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                                    <div className="flex-shrink-0">
                                        {step.completed ? (
                                            <CheckCircle className="w-6 h-6 text-green-600" />
                                        ) : (
                                            <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
                                                <span className="text-xs font-medium text-gray-600">{index + 1}</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-medium text-gray-900">{step.title}</h4>
                                        <p className="text-sm text-gray-600">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Start Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle className="flex items-center text-lg">
                                <Building2 className="w-5 h-5 mr-2 text-blue-600" />
                                Create Your Workspace
                            </CardTitle>
                            <CardDescription>
                                Start by creating your first workspace to organize everything
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                                <Link href="/workspace/create">
                                    <Plus className="w-4 h-4 mr-2" />
                                    Create Workspace
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle className="flex items-center text-lg">
                                <Settings className="w-5 h-5 mr-2 text-purple-600" />
                                Setup Checklist
                            </CardTitle>
                            <CardDescription>
                                Follow our comprehensive setup guide to configure everything properly
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Button asChild variant="outline" className="w-full">
                                    <Link href="/docs/setup">
                                        <Settings className="w-4 h-4 mr-2" />
                                        View Setup Guide
                                    </Link>
                                </Button>
                                <Button asChild variant="outline" className="w-full">
                                    <Link href="/docs">
                                        <BookOpen className="w-4 h-4 mr-2" />
                                        Browse Documentation
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Features Preview */}
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle>What You Can Do</CardTitle>
                        <CardDescription>
                            Here&apos;s a preview of the powerful features waiting for you
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <Users className="w-6 h-6 text-blue-600" />
                                </div>
                                <h4 className="font-medium text-gray-900 mb-2">Audience Management</h4>
                                <p className="text-sm text-gray-600">
                                    Import, segment, and manage your subscribers with powerful tools
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <Mail className="w-6 h-6 text-green-600" />
                                </div>
                                <h4 className="font-medium text-gray-900 mb-2">Email Campaigns</h4>
                                <p className="text-sm text-gray-600">
                                    Create, schedule, and send beautiful newsletters to your audience
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <BarChart3 className="w-6 h-6 text-orange-600" />
                                </div>
                                <h4 className="font-medium text-gray-900 mb-2">Analytics & Insights</h4>
                                <p className="text-sm text-gray-600">
                                    Track performance, engagement, and growth with detailed analytics
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
