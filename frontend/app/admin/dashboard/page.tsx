import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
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
  Download,
  ShoppingCart,
  Zap,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Bell,
  Search,
  Settings,
  User,
  FileText,
  BarChart4,
  PieChart,
  Calendar,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';

const AdminDashboard = () => {
  const [timeRange, setTimeRange] = useState('7d');
  
  // Mock data - in real app, this would come from API
  const dashboardData = {
    overview: {
      subscribers: { total: 12457, change: 12.5, trend: 'up' },
      freebies: { total: 23, change: 8.2, trend: 'up' },
      campaigns: { total: 45, change: -3.1, trend: 'down' },
      conversion: { rate: 4.2, change: 1.8, trend: 'up' }
    },
    recentActivity: [
      {
        id: 1,
        type: 'subscriber',
        action: 'New subscriber',
        user: 'sarah@example.com',
        time: '2 min ago',
        status: 'success'
      },
      {
        id: 2,
        type: 'freebie',
        action: 'Freebie downloaded',
        user: 'mike@example.com',
        freebie: 'E-book Template',
        time: '5 min ago',
        status: 'success'
      },
      {
        id: 3,
        type: 'campaign',
        action: 'Campaign sent',
        user: 'Newsletter #24',
        time: '1 hour ago',
        status: 'processing'
      },
      {
        id: 4,
        type: 'system',
        action: 'Import completed',
        user: 'CSV Import',
        time: '2 hours ago',
        status: 'success'
      },
      {
        id: 5,
        type: 'alert',
        action: 'High bounce rate',
        user: 'Campaign #22',
        time: '3 hours ago',
        status: 'warning'
      }
    ],
    topFreebies: [
      { name: 'E-book Template', downloads: 1245, conversion: 12.4 },
      { name: 'Checklist Pack', downloads: 987, conversion: 9.8 },
      { name: 'Video Course', downloads: 756, conversion: 15.2 },
      { name: 'Swipes File', downloads: 543, conversion: 8.7 },
      { name: 'Template Bundle', downloads: 432, conversion: 11.3 }
    ],
    campaignPerformance: [
      { name: 'Newsletter #24', sent: 12457, opened: 8456, clicked: 2345, rate: 18.8 },
      { name: 'Welcome Series', sent: 3241, opened: 2987, clicked: 1543, rate: 47.6 },
      { name: 'Product Launch', sent: 8754, opened: 6543, clicked: 1987, rate: 22.7 },
      { name: 'Weekly Update', sent: 9567, opened: 7234, clicked: 1876, rate: 19.6 }
    ]
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? 
      <ArrowUpRight className="h-4 w-4 text-green-500" /> : 
      <ArrowDownRight className="h-4 w-4 text-red-500" />;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'processing':
        return <Clock className="h-4 w-4 text-blue-500" />;
      default:
        return <CheckCircle2 className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-backdrop-blur:bg-background/60">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Dashboard</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-1">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard">Overview</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/audience">Audience</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/freebies">Freebies</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/campaigns">Campaigns</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/analytics">Analytics</Link>
              </Button>
            </div>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            {/* Search */}
            <div className="hidden md:flex items-center space-x-2 rounded-md border px-3 py-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none outline-none text-sm w-64"
              />
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-primary to-purple-600">
                    <User className="h-4 w-4 text-white" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings">Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex-1 space-y-6 p-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's what's happening with your audience today.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Last 7 days
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setTimeRange('24h')}>Last 24 hours</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTimeRange('7d')}>Last 7 days</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTimeRange('30d')}>Last 30 days</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTimeRange('90d')}>Last 90 days</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button asChild>
              <Link href="/freebies/new">
                <Plus className="mr-2 h-4 w-4" />
                New Freebie
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Subscribers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardData.overview.subscribers.total.toLocaleString()}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                {getTrendIcon(dashboardData.overview.subscribers.trend)}
                <span className={dashboardData.overview.subscribers.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                  {dashboardData.overview.subscribers.change}% from last period
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Freebies</CardTitle>
              <Download className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardData.overview.freebies.total}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                {getTrendIcon(dashboardData.overview.freebies.trend)}
                <span className={dashboardData.overview.freebies.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                  {dashboardData.overview.freebies.change}% from last period
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Campaigns Sent</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardData.overview.campaigns.total}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                {getTrendIcon(dashboardData.overview.campaigns.trend)}
                <span className={dashboardData.overview.campaigns.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                  {Math.abs(dashboardData.overview.campaigns.change)}% from last period
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardData.overview.conversion.rate}%</div>
              <div className="flex items-center text-xs text-muted-foreground">
                {getTrendIcon(dashboardData.overview.conversion.trend)}
                <span className={dashboardData.overview.conversion.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                  {dashboardData.overview.conversion.change}% from last period
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          {/* Recent Activity & Top Freebies */}
          <div className="lg:col-span-3 space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest actions and events from your audience</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboardData.recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4">
                      {getStatusIcon(activity.status)}
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.user}</p>
                      </div>
                      <div className="text-sm text-muted-foreground">{activity.time}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Performing Freebies */}
            <Card>
              <CardHeader>
                <CardTitle>Top Freebies</CardTitle>
                <CardDescription>Your most downloaded lead magnets</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboardData.topFreebies.map((freebie, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                          <FileText className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{freebie.name}</p>
                          <p className="text-xs text-muted-foreground">{freebie.downloads.toLocaleString()} downloads</p>
                        </div>
                      </div>
                      <Badge variant="secondary">{freebie.conversion}% CR</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Campaign Performance & Charts */}
          <div className="lg:col-span-4 space-y-6">
            {/* Campaign Performance */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Campaign Performance</CardTitle>
                    <CardDescription>Recent email campaign metrics</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboardData.campaignPerformance.map((campaign, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{campaign.name}</span>
                        <span className="text-sm text-muted-foreground">{campaign.rate}% CTR</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <div className="text-muted-foreground">Sent</div>
                          <div className="font-medium">{campaign.sent.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Opened</div>
                          <div className="font-medium">{campaign.opened.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Clicked</div>
                          <div className="font-medium">{campaign.clicked.toLocaleString()}</div>
                        </div>
                      </div>
                      <Progress value={(campaign.clicked / campaign.sent) * 100} className="h-1" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and shortcuts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button asChild variant="outline" className="h-auto py-4">
                    <Link href="/freebies/new">
                      <div className="flex items-center space-x-3">
                        <Download className="h-5 w-5" />
                        <div className="text-left">
                          <div className="font-medium">Create Freebie</div>
                          <div className="text-xs text-muted-foreground">New lead magnet</div>
                        </div>
                      </div>
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-auto py-4">
                    <Link href="/campaigns/new">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-5 w-5" />
                        <div className="text-left">
                          <div className="font-medium">Send Campaign</div>
                          <div className="text-xs text-muted-foreground">Email newsletter</div>
                        </div>
                      </div>
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-auto py-4">
                    <Link href="/audience/import">
                      <div className="flex items-center space-x-3">
                        <Users className="h-5 w-5" />
                        <div className="text-left">
                          <div className="font-medium">Import Contacts</div>
                          <div className="text-xs text-muted-foreground">CSV upload</div>
                        </div>
                      </div>
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-auto py-4">
                    <Link href="/analytics">
                      <div className="flex items-center space-x-3">
                        <BarChart4 className="h-5 w-5" />
                        <div className="text-left">
                          <div className="font-medium">View Reports</div>
                          <div className="text-xs text-muted-foreground">Detailed analytics</div>
                        </div>
                      </div>
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;