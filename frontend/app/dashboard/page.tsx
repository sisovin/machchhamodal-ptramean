import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
    LayoutDashboard,
    Plus,
    Mail,
    BarChart3,
    Settings,
    LogOut,
    Rocket,
    Users,
    FileText,
    Zap
} from 'lucide-react'

export default async function DashboardPage() {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        redirect('/login')
    }

    const user = await getUserFromToken(accessToken)

    if (!user) {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                <LayoutDashboard className="w-5 h-5 text-white" />
                            </div>
                            <h1 className="text-xl font-bold text-gray-900">
                                Machchhamodal Ptramean
                            </h1>
                            <Badge variant="secondary" className="text-xs">
                                Dashboard
                            </Badge>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center">
                                    <span className="text-sm font-medium text-white">
                                        {(user.displayName || user.username || user.email || 'U')?.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="hidden md:block">
                                    <p className="text-sm font-medium text-gray-900">
                                        {user.displayName || user.username || 'User'}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {user.email || 'No email'}
                                    </p>
                                </div>
                            </div>
                            <form action="/logout" method="post">
                                <Button
                                    type="submit"
                                    variant="ghost"
                                    size="sm"
                                    className="text-gray-500 hover:text-gray-700"
                                >
                                    <LogOut className="w-4 h-4 mr-2" />
                                    Logout
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* Welcome Section */}
                <div className="mb-8">
                    <Card className="bg-gradient-to-r from-primary/5 to-purple-600/5 border-primary/20">
                        <CardHeader>
                            <CardTitle className="text-2xl flex items-center">
                                <Rocket className="w-6 h-6 mr-3 text-primary" />
                                Welcome back, {user.displayName || user.username || 'User'}!
                            </CardTitle>
                            <CardDescription className="text-base">
                                Your authentication system is working perfectly. Here&apos;s what&apos;s next for your newsletter platform.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="flex items-center space-x-3 p-4 bg-white rounded-lg border">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <Plus className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">Create Workspace</p>
                                        <p className="text-sm text-gray-500">Set up your first workspace</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3 p-4 bg-white rounded-lg border">
                                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                        <Zap className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">Build Freebie</p>
                                        <p className="text-sm text-gray-500">Create lead magnets</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3 p-4 bg-white rounded-lg border">
                                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <Mail className="w-5 h-5 text-purple-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">Email Campaigns</p>
                                        <p className="text-sm text-gray-500">Set up automated emails</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3 p-4 bg-white rounded-lg border">
                                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                        <BarChart3 className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">View Analytics</p>
                                        <p className="text-sm text-gray-500">Track performance</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle className="flex items-center text-lg">
                                <Users className="w-5 h-5 mr-2 text-blue-600" />
                                Audience Management
                            </CardTitle>
                            <CardDescription>
                                Import and manage your subscribers
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Button asChild className="w-full" variant="outline">
                                    <Link href="/workspace/create">
                                        <Plus className="w-4 h-4 mr-2" />
                                        Create Workspace
                                    </Link>
                                </Button>
                                <Button asChild className="w-full" variant="outline">
                                    <Link href="/workspace">
                                        <Settings className="w-4 h-4 mr-2" />
                                        Manage Workspaces
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle className="flex items-center text-lg">
                                <FileText className="w-5 h-5 mr-2 text-green-600" />
                                Content Creation
                            </CardTitle>
                            <CardDescription>
                                Build freebies and landing pages
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Button asChild className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                                    <Link href="/freebie-builder">
                                        <Zap className="w-4 h-4 mr-2" />
                                        Freebie Builder
                                    </Link>
                                </Button>
                                <Button asChild className="w-full" variant="outline">
                                    <Link href="/shop-pages">
                                        <FileText className="w-4 h-4 mr-2" />
                                        Shop Pages
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle className="flex items-center text-lg">
                                <Mail className="w-5 h-5 mr-2 text-purple-600" />
                                Email Marketing
                            </CardTitle>
                            <CardDescription>
                                Create and schedule campaigns
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Button asChild className="w-full" variant="outline">
                                    <Link href="/newsletters">
                                        <Mail className="w-4 h-4 mr-2" />
                                        Newsletters
                                    </Link>
                                </Button>
                                <Button asChild className="w-full" variant="outline">
                                    <Link href="/analytics">
                                        <BarChart3 className="w-4 h-4 mr-2" />
                                        Analytics
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <Users className="w-5 h-5 text-blue-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Total Subscribers</p>
                                    <p className="text-2xl font-bold text-gray-900">0</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                    <Mail className="w-5 h-5 text-green-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Campaigns Sent</p>
                                    <p className="text-2xl font-bold text-gray-900">0</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <FileText className="w-5 h-5 text-purple-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Freebies Created</p>
                                    <p className="text-2xl font-bold text-gray-900">0</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                    <BarChart3 className="w-5 h-5 text-orange-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Open Rate</p>
                                    <p className="text-2xl font-bold text-gray-900">0%</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
}
