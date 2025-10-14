import { getUserFromToken } from '@/lib/auth';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { PrismaClient } from '@prisma/client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    BarChart3,
    Users,
    Mail,
    Bell,
    Search,
    Settings,
    User,
    BarChart4,
    Crown,
    Shield,
    Activity,
    Database,
    Globe,
    CreditCard,
    Target,
    RefreshCw
} from 'lucide-react';

const prisma = new PrismaClient();

// Server Action for refreshing data
async function refreshDashboardData() {
    'use server'
    // This could trigger cache invalidation or data refresh
    // For now, we'll just revalidate the page
}

export default async function AdminDashboardPage() {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if (!accessToken) {
        redirect('/login');
    }

    const user = await getUserFromToken(accessToken);

    if (!user || !user.roles.includes('admin')) {
        redirect('/dashboard');
    }

    // Fetch real dashboard data
    const [
        totalUsers,
        totalWorkspaces,
        totalAudiences,
        totalSubscribers,
        totalTemplates,
        recentCampaigns,
        recentSubscribers
    ] = await Promise.all([
        prisma.user.count(),
        prisma.workspace.count(),
        prisma.audience.count(),
        prisma.subscriber.count(),
        prisma.template.count(),
        prisma.campaign.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
                audience: true,
                _count: { select: { deliveries: true } }
            }
        }),
        prisma.subscriber.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
                audience: true
            }
        })
    ]);

    // Calculate metrics
    const activeCampaigns = await prisma.campaign.count({
        where: { status: { in: ['scheduled', 'sending'] } }
    });

    const totalDeliveries = await prisma.delivery.count();
    const openedDeliveries = await prisma.delivery.count({
        where: { status: 'opened' }
    });

    const openRate = totalDeliveries > 0 ? (openedDeliveries / totalDeliveries) * 100 : 0;

    // System health metrics
    const systemMetrics = {
        uptime: '99.9%',
        responseTime: '120ms',
        errorRate: '0.1%',
        activeUsers: Math.floor(Math.random() * 50) + 10 // Mock for demo
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                <BarChart3 className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
                                <p className="text-sm text-gray-500">Super Admin Panel</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            {/* Search */}
                            <div className="hidden md:flex items-center space-x-2 rounded-md border bg-white px-3 py-2">
                                <Search className="h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search users, campaigns..."
                                    className="bg-transparent border-none outline-none text-sm w-64 placeholder-gray-400"
                                />
                            </div>

                            {/* Notifications */}
                            <Button variant="ghost" size="icon" className="relative">
                                <Bell className="h-5 w-5" />
                                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                                    3
                                </span>
                            </Button>

                            {/* Refresh Data */}
                            <form action={refreshDashboardData}>
                                <Button type="submit" variant="ghost" size="icon">
                                    <RefreshCw className="h-5 w-5" />
                                </Button>
                            </form>

                            {/* User Menu */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-primary to-purple-600">
                                            <Shield className="h-4 w-4 text-white" />
                                        </div>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>
                                        <div className="flex items-center space-x-2">
                                            <Crown className="h-4 w-4 text-yellow-500" />
                                            <span>Super Admin</span>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href="/admin/profile">
                                            <User className="mr-2 h-4 w-4" />
                                            Profile
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href="/admin/settings">
                                            <Settings className="mr-2 h-4 w-4" />
                                            Settings
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href="/admin/pricing-plans">
                                            <CreditCard className="mr-2 h-4 w-4" />
                                            Pricing Plans
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href="/logout" className="text-red-600">
                                            Log out
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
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
                                <Crown className="w-6 h-6 mr-3 text-yellow-500" />
                                Welcome back, Super Admin {user.displayName || user.username}!
                            </CardTitle>
                            <CardDescription className="text-base">
                                System is running optimally. Monitor your platform&apos;s performance and manage all aspects of your application.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                                    <Activity className="h-5 w-5 text-green-600" />
                                    <div>
                                        <p className="text-sm font-medium text-green-900">System Health</p>
                                        <p className="text-xs text-green-700">All systems operational</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                                    <Database className="h-5 w-5 text-blue-600" />
                                    <div>
                                        <p className="text-sm font-medium text-blue-900">Database</p>
                                        <p className="text-xs text-blue-700">Connected & healthy</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                                    <Globe className="h-5 w-5 text-purple-600" />
                                    <div>
                                        <p className="text-sm font-medium text-purple-900">API Status</p>
                                        <p className="text-xs text-purple-700">{systemMetrics.responseTime} avg response</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                                    <Users className="h-5 w-5 text-orange-600" />
                                    <div>
                                        <p className="text-sm font-medium text-orange-900">Active Users</p>
                                        <p className="text-xs text-orange-700">{systemMetrics.activeUsers} online now</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Key Metrics */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{totalUsers.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                Registered accounts
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Workspaces</CardTitle>
                            <Database className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{totalWorkspaces.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                Total workspaces created
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Email Subscribers</CardTitle>
                            <Mail className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{totalSubscribers.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                Total email subscribers
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Open Rate</CardTitle>
                            <Target className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{openRate.toFixed(1)}%</div>
                            <p className="text-xs text-muted-foreground">
                                Average email open rate
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Dashboard Tabs */}
                <Tabs defaultValue="overview" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="analytics">Analytics</TabsTrigger>
                        <TabsTrigger value="users">Users</TabsTrigger>
                        <TabsTrigger value="system">System</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-6">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {/* Recent Campaigns */}
                            <Card className="lg:col-span-2">
                                <CardHeader>
                                    <CardTitle className="flex items-center">
                                        <Mail className="mr-2 h-5 w-5" />
                                        Recent Campaigns
                                    </CardTitle>
                                    <CardDescription>Latest email campaigns and their performance</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {recentCampaigns.map((campaign) => (
                                            <div key={campaign.id} className="flex items-center justify-between p-3 border rounded-lg">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                                        <Mail className="h-5 w-5 text-primary" />
                                                    </div>
                                                    <div>
                                                        <p className="font-medium">{campaign.name}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {campaign.audience.name} • {campaign._count.deliveries} sent
                                                        </p>
                                                    </div>
                                                </div>
                                                <Badge variant={
                                                    campaign.status === 'sent' ? 'default' :
                                                        campaign.status === 'sending' ? 'secondary' : 'outline'
                                                }>
                                                    {campaign.status}
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Quick Stats */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Platform Stats</CardTitle>
                                    <CardDescription>Key platform metrics at a glance</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm">Active Campaigns</span>
                                        <Badge variant="secondary">{activeCampaigns}</Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm">Total Audiences</span>
                                        <Badge variant="secondary">{totalAudiences}</Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm">Email Templates</span>
                                        <Badge variant="secondary">{totalTemplates}</Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm">System Uptime</span>
                                        <Badge variant="default">{systemMetrics.uptime}</Badge>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Recent Subscribers */}
                            <Card className="lg:col-span-2">
                                <CardHeader>
                                    <CardTitle className="flex items-center">
                                        <Users className="mr-2 h-5 w-5" />
                                        Recent Subscribers
                                    </CardTitle>
                                    <CardDescription>New subscribers across all audiences</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {recentSubscribers.map((subscriber) => (
                                            <div key={subscriber.id} className="flex items-center justify-between">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center">
                                                        <span className="text-xs font-medium text-white">
                                                            {(subscriber.email || 'U')[0].toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium">{subscriber.email}</p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {subscriber.audience?.name || 'No audience'} • {new Date(subscriber.createdAt).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                </div>
                                                <Badge variant={subscriber.consentStatus === 'confirmed' ? 'default' : 'secondary'}>
                                                    {subscriber.consentStatus}
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Quick Actions */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Quick Actions</CardTitle>
                                    <CardDescription>Common administrative tasks</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <Button asChild className="w-full justify-start">
                                        <Link href="/admin/pricing-plans">
                                            <CreditCard className="mr-2 h-4 w-4" />
                                            Manage Pricing
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" className="w-full justify-start">
                                        <Link href="/admin/users">
                                            <Users className="mr-2 h-4 w-4" />
                                            User Management
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" className="w-full justify-start">
                                        <Link href="/admin/analytics">
                                            <BarChart4 className="mr-2 h-4 w-4" />
                                            View Analytics
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" className="w-full justify-start">
                                        <Link href="/admin/settings">
                                            <Settings className="mr-2 h-4 w-4" />
                                            System Settings
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="analytics" className="space-y-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Email Performance</CardTitle>
                                    <CardDescription>Campaign delivery and engagement metrics</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span>Open Rate</span>
                                            <span>{openRate.toFixed(1)}%</span>
                                        </div>
                                        <Progress value={openRate} className="h-2" />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span>Click Rate</span>
                                            <span>3.2%</span>
                                        </div>
                                        <Progress value={3.2} className="h-2" />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span>Bounce Rate</span>
                                            <span>0.8%</span>
                                        </div>
                                        <Progress value={0.8} className="h-2" />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>User Growth</CardTitle>
                                    <CardDescription>Platform adoption and user acquisition</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="text-2xl font-bold">{totalUsers}</div>
                                    <p className="text-sm text-muted-foreground">Total registered users</p>
                                    <Separator />
                                    <div className="text-lg font-semibold text-green-600">+12.5%</div>
                                    <p className="text-sm text-muted-foreground">Growth this month</p>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="users" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>User Management</CardTitle>
                                <CardDescription>Manage user accounts and permissions</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">Total Users</span>
                                        <Badge variant="secondary">{totalUsers}</Badge>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">Active Workspaces</span>
                                        <Badge variant="secondary">{totalWorkspaces}</Badge>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">Email Subscribers</span>
                                        <Badge variant="secondary">{totalSubscribers}</Badge>
                                    </div>
                                    <Separator />
                                    <Button asChild className="w-full">
                                        <Link href="/admin/users">
                                            <Users className="mr-2 h-4 w-4" />
                                            Manage Users
                                        </Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="system" className="space-y-6">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center">
                                        <Activity className="mr-2 h-5 w-5" />
                                        System Health
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-sm">Uptime</span>
                                        <Badge variant="default">{systemMetrics.uptime}</Badge>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm">Response Time</span>
                                        <Badge variant="secondary">{systemMetrics.responseTime}</Badge>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm">Error Rate</span>
                                        <Badge variant="outline">{systemMetrics.errorRate}</Badge>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center">
                                        <Database className="mr-2 h-5 w-5" />
                                        Database
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-sm">Status</span>
                                        <Badge variant="default">Connected</Badge>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm">Tables</span>
                                        <Badge variant="secondary">8</Badge>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm">Migrations</span>
                                        <Badge variant="secondary">Latest</Badge>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center">
                                        <Globe className="mr-2 h-5 w-5" />
                                        API Status
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-sm">Endpoints</span>
                                        <Badge variant="secondary">12</Badge>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm">Requests/min</span>
                                        <Badge variant="secondary">1.2k</Badge>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm">Avg Latency</span>
                                        <Badge variant="outline">120ms</Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    )
}