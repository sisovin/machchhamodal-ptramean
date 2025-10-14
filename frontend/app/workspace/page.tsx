import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PrismaClient } from '@prisma/client'
import {
    Plus,
    Building2,
    Users,
    Mail,
    BarChart3,
    Settings,
    Calendar,
    ArrowRight,
    Zap
} from 'lucide-react'

const prisma = new PrismaClient()

export default async function WorkspacePage() {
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
            updatedAt: true,
            plan: true,
            _count: {
                select: {
                    audiences: true,
                    campaigns: true,
                }
            }
        },
        orderBy: { createdAt: 'desc' }
    })

    // Check workspace limits based on plan
    const planLimits = {
        free: 1,
        pro: 5,
        enterprise: 50
    }

    const userPlan = workspaces.length > 0 ? workspaces[0].plan : 'free'
    const currentWorkspaceCount = workspaces.length
    const maxWorkspaces = planLimits[userPlan as keyof typeof planLimits] || 1
    const canCreateWorkspace = currentWorkspaceCount < maxWorkspaces

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                <Building2 className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">Workspaces</h1>
                                <p className="text-sm text-gray-500">Manage your newsletter workspaces</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            {canCreateWorkspace ? (
                                <Button asChild className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                                    <Link href="/workspace/create">
                                        <Plus className="w-4 h-4 mr-2" />
                                        Create Workspace
                                    </Link>
                                </Button>
                            ) : (
                                <div className="text-right">
                                    <p className="text-sm text-gray-600 mb-1">
                                        {currentWorkspaceCount}/{maxWorkspaces} workspaces used
                                    </p>
                                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                                        <Link href="/pricing">
                                            <Zap className="w-4 h-4 mr-2" />
                                            Upgrade to Pro
                                        </Link>
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {workspaces.length === 0 ? (
                    /* Empty State */
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Building2 className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">No workspaces yet</h2>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Create your first workspace to start building newsletters, managing audiences, and running campaigns.
                        </p>
                        <div className="space-y-4">
                            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                                <Link href="/workspace/create">
                                    <Plus className="w-5 h-5 mr-2" />
                                    Create Your First Workspace
                                </Link>
                            </Button>
                            <div className="text-center">
                                <p className="text-sm text-gray-500 mb-2">Need help getting started?</p>
                                <Button asChild variant="outline" size="sm">
                                    <Link href="/workspace/setup">
                                        <Settings className="w-4 h-4 mr-2" />
                                        Setup Guide
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Workspaces Grid */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {workspaces.map((workspace) => (
                            <Card key={workspace.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <CardTitle className="text-lg">{workspace.name}</CardTitle>
                                            <CardDescription className="mt-1">
                                                Created {new Date(workspace.createdAt).toLocaleDateString()}
                                            </CardDescription>
                                        </div>
                                        <Badge variant="secondary" className="ml-2">
                                            {workspace.plan}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {/* Stats */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="text-center">
                                                <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg mx-auto mb-2">
                                                    <Users className="w-4 h-4 text-blue-600" />
                                                </div>
                                                <p className="text-2xl font-bold text-gray-900">{workspace._count.audiences}</p>
                                                <p className="text-xs text-gray-500">Audiences</p>
                                            </div>
                                            <div className="text-center">
                                                <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg mx-auto mb-2">
                                                    <Mail className="w-4 h-4 text-green-600" />
                                                </div>
                                                <p className="text-2xl font-bold text-gray-900">{workspace._count.campaigns}</p>
                                                <p className="text-xs text-gray-500">Campaigns</p>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex space-x-2">
                                            <Button asChild variant="outline" size="sm" className="flex-1">
                                                <Link href={`/workspace/${workspace.id}`}>
                                                    <Settings className="w-4 h-4 mr-2" />
                                                    Manage
                                                </Link>
                                            </Button>
                                            <Button asChild variant="outline" size="sm" className="flex-1">
                                                <Link href={`/workspace/${workspace.id}/campaigns`}>
                                                    <Mail className="w-4 h-4 mr-2" />
                                                    Campaigns
                                                </Link>
                                            </Button>
                                        </div>

                                        {/* Quick Links */}
                                        <div className="pt-2 border-t">
                                            <div className="flex flex-wrap gap-2">
                                                <Button asChild variant="ghost" size="sm">
                                                    <Link href={`/workspace/${workspace.id}/audiences`}>
                                                        <Users className="w-3 h-3 mr-1" />
                                                        Audiences
                                                    </Link>
                                                </Button>
                                                <Button asChild variant="ghost" size="sm">
                                                    <Link href={`/workspace/${workspace.id}/analytics`}>
                                                        <BarChart3 className="w-3 h-3 mr-1" />
                                                        Analytics
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                        {/* Create New Workspace Card */}
                        {canCreateWorkspace && (
                            <Card className="border-dashed border-2 hover:border-primary/50 transition-colors">
                                <CardContent className="flex flex-col items-center justify-center h-full min-h-[200px] text-center">
                                    <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-purple-600/10 rounded-full flex items-center justify-center mb-4">
                                        <Plus className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Create New Workspace</h3>
                                    <p className="text-sm text-gray-500 mb-4">
                                        Start a new project with separate audiences and campaigns
                                    </p>
                                    <Button asChild className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                                        <Link href="/workspace/create">
                                            <Plus className="w-4 h-4 mr-2" />
                                            Create Workspace
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                )}
            </main>
        </div>
    )
}
