import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Activity, Database, HardDrive, Wifi, AlertTriangle, CheckCircle, Clock, Zap, Server, Mail } from 'lucide-react'

const prisma = new PrismaClient()

export default async function AdminSystemPage() {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        redirect('/login')
    }

    const user = await getUserFromToken(accessToken)

    if (!user || !user.roles.includes('admin')) {
        redirect('/dashboard')
    }

    // Get system metrics
    const [
        totalUsers,
        totalWorkspaces,
        totalCampaigns,
        totalDeliveries,
        activeCampaigns,
        systemHealth
    ] = await Promise.all([
        prisma.user.count(),
        prisma.workspace.count(),
        prisma.campaign.count(),
        prisma.delivery.count(),
        prisma.campaign.count({
            where: { status: { in: ['scheduled', 'sending'] } }
        }),
        // Mock system health data - in real app, this would come from monitoring service
        Promise.resolve({
            uptime: '99.9%',
            responseTime: '120ms',
            errorRate: '0.1%',
            cpuUsage: 45,
            memoryUsage: 67,
            diskUsage: 34,
            networkIn: '2.4 MB/s',
            networkOut: '1.8 MB/s',
            activeConnections: 156,
            queuedRequests: 3
        })
    ])

    // Calculate rates
    const openRate = totalDeliveries > 0 ?
        (await prisma.delivery.count({ where: { status: 'opened' } }) / totalDeliveries) * 100 : 0

    const clickRate = totalDeliveries > 0 ?
        (await prisma.delivery.count({ where: { status: 'clicked' } }) / totalDeliveries) * 100 : 0

    const bounceRate = totalDeliveries > 0 ?
        (await prisma.delivery.count({ where: { status: 'bounced' } }) / totalDeliveries) * 100 : 0

    // Recent system events (mock data)
    const systemEvents = [
        {
            id: 1,
            type: 'info',
            message: 'Database backup completed successfully',
            timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
            details: 'Backup size: 2.4 GB, Duration: 45 seconds'
        },
        {
            id: 2,
            type: 'warning',
            message: 'High memory usage detected',
            timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
            details: 'Memory usage peaked at 89%, auto-scaling triggered'
        },
        {
            id: 3,
            type: 'success',
            message: 'Email service reconnected',
            timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
            details: 'SMTP connection restored after temporary outage'
        },
        {
            id: 4,
            type: 'error',
            message: 'Failed login attempt',
            timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
            details: 'IP: 192.168.1.100, User: unknown, Attempts: 3'
        },
        {
            id: 5,
            type: 'info',
            message: 'New user registration',
            timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
            details: 'User ID: 12345, Email: user@example.com'
        }
    ]

    const getEventIcon = (type: string) => {
        switch (type) {
            case 'error':
                return <AlertTriangle className="h-4 w-4 text-red-500" />
            case 'warning':
                return <AlertTriangle className="h-4 w-4 text-yellow-500" />
            case 'success':
                return <CheckCircle className="h-4 w-4 text-green-500" />
            default:
                return <Clock className="h-4 w-4 text-blue-500" />
        }
    }

    const getEventBadgeVariant = (type: string) => {
        switch (type) {
            case 'error':
                return 'destructive'
            case 'warning':
                return 'secondary'
            case 'success':
                return 'default'
            default:
                return 'outline'
        }
    }

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">System Monitoring</h1>
                    <p className="text-muted-foreground">
                        Real-time system health, performance metrics, and monitoring
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Badge variant="default" className="px-3 py-1">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        All Systems Operational
                    </Badge>
                    <Button variant="outline" size="sm">
                        <Activity className="mr-2 h-4 w-4" />
                        Refresh
                    </Button>
                </div>
            </div>

            {/* System Overview Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
                        <Server className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{systemHealth.uptime}</div>
                        <p className="text-xs text-muted-foreground">
                            Last 30 days
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
                        <Zap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{systemHealth.responseTime}</div>
                        <p className="text-xs text-muted-foreground">
                            API endpoints
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Connections</CardTitle>
                        <Wifi className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{systemHealth.activeConnections}</div>
                        <p className="text-xs text-muted-foreground">
                            Real-time users
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{systemHealth.errorRate}</div>
                        <p className="text-xs text-muted-foreground">
                            Last 24 hours
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="performance" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="performance">Performance</TabsTrigger>
                    <TabsTrigger value="database">Database</TabsTrigger>
                    <TabsTrigger value="email">Email</TabsTrigger>
                    <TabsTrigger value="logs">System Logs</TabsTrigger>
                </TabsList>

                <TabsContent value="performance" className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Resource Usage</CardTitle>
                                <CardDescription>Current system resource utilization</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>CPU Usage</span>
                                        <span>{systemHealth.cpuUsage}%</span>
                                    </div>
                                    <Progress value={systemHealth.cpuUsage} className="h-2" />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Memory Usage</span>
                                        <span>{systemHealth.memoryUsage}%</span>
                                    </div>
                                    <Progress value={systemHealth.memoryUsage} className="h-2" />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Disk Usage</span>
                                        <span>{systemHealth.diskUsage}%</span>
                                    </div>
                                    <Progress value={systemHealth.diskUsage} className="h-2" />
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Network Traffic</CardTitle>
                                <CardDescription>Inbound and outbound network activity</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-3 border rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                            <Wifi className="h-4 w-4 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Inbound</p>
                                            <p className="text-xs text-muted-foreground">Data received</p>
                                        </div>
                                    </div>
                                    <span className="text-sm font-medium">{systemHealth.networkIn}</span>
                                </div>

                                <div className="flex items-center justify-between p-3 border rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <Wifi className="h-4 w-4 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Outbound</p>
                                            <p className="text-xs text-muted-foreground">Data sent</p>
                                        </div>
                                    </div>
                                    <span className="text-sm font-medium">{systemHealth.networkOut}</span>
                                </div>

                                <div className="flex items-center justify-between p-3 border rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                                            <Clock className="h-4 w-4 text-orange-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Queued Requests</p>
                                            <p className="text-xs text-muted-foreground">Pending processing</p>
                                        </div>
                                    </div>
                                    <span className="text-sm font-medium">{systemHealth.queuedRequests}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="database" className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Database className="mr-2 h-5 w-5" />
                                    Database Health
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-sm">Status</span>
                                    <Badge variant="default">Connected</Badge>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm">Active Connections</span>
                                    <Badge variant="secondary">23</Badge>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm">Query Latency</span>
                                    <Badge variant="outline">45ms</Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Data Overview</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-sm">Users</span>
                                    <Badge variant="secondary">{totalUsers}</Badge>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm">Workspaces</span>
                                    <Badge variant="secondary">{totalWorkspaces}</Badge>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm">Campaigns</span>
                                    <Badge variant="secondary">{totalCampaigns}</Badge>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm">Deliveries</span>
                                    <Badge variant="secondary">{totalDeliveries}</Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Database Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Button variant="outline" className="w-full justify-start">
                                    <Database className="mr-2 h-4 w-4" />
                                    Run Optimization
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                    <HardDrive className="mr-2 h-4 w-4" />
                                    Create Backup
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                    <Activity className="mr-2 h-4 w-4" />
                                    View Slow Queries
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="email" className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Open Rate</CardTitle>
                                <Mail className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{openRate.toFixed(1)}%</div>
                                <p className="text-xs text-muted-foreground">
                                    Emails opened
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Click Rate</CardTitle>
                                <Activity className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{clickRate.toFixed(1)}%</div>
                                <p className="text-xs text-muted-foreground">
                                    Links clicked
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Bounce Rate</CardTitle>
                                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{bounceRate.toFixed(1)}%</div>
                                <p className="text-xs text-muted-foreground">
                                    Failed deliveries
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
                                <Zap className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{activeCampaigns}</div>
                                <p className="text-xs text-muted-foreground">
                                    Currently sending
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="logs" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>System Event Log</CardTitle>
                            <CardDescription>Recent system events and activities</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {systemEvents.map((event) => (
                                    <div key={event.id} className="flex items-start space-x-4 p-3 border rounded-lg">
                                        {getEventIcon(event.type)}
                                        <div className="flex-1 space-y-1">
                                            <div className="flex items-center justify-between">
                                                <p className="text-sm font-medium">{event.message}</p>
                                                <Badge variant={getEventBadgeVariant(event.type)}>
                                                    {event.type}
                                                </Badge>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{event.details}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {event.timestamp.toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
