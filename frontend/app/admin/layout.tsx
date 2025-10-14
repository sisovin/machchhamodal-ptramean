import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    BarChart3,
    Users,
    Settings,
    CreditCard,
    Shield,
    Database,
    Home,
    ChevronRight
} from 'lucide-react'

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        redirect('/login')
    }

    const user = await getUserFromToken(accessToken)

    if (!user || !user.roles.includes('admin')) {
        redirect('/dashboard')
    }

    const navigation = [
        {
            name: 'Dashboard',
            href: '/admin/dashboard',
            icon: BarChart3,
            current: false
        },
        {
            name: 'Users',
            href: '/admin/users',
            icon: Users,
            current: false
        },
        {
            name: 'Pricing Plans',
            href: '/admin/pricing-plans',
            icon: CreditCard,
            current: false
        },
        {
            name: 'System',
            href: '/admin/system',
            icon: Database,
            current: false
        },
        {
            name: 'Settings',
            href: '/admin/settings',
            icon: Settings,
            current: false
        }
    ]

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg">
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                <Shield className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-gray-900">Admin Panel</h1>
                                <Badge variant="secondary" className="text-xs">Super Admin</Badge>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-6 space-y-2">
                        {navigation.map((item) => {
                            const Icon = item.icon
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors"
                                >
                                    <Icon className="mr-3 h-5 w-5" />
                                    {item.name}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* User Info */}
                    <div className="p-4 border-t border-gray-200">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center">
                                <span className="text-sm font-medium text-white">
                                    {(user.displayName || user.username || user.email || 'A')[0].toUpperCase()}
                                </span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                    {user.displayName || user.username}
                                </p>
                                <p className="text-xs text-gray-500 truncate">
                                    {user.email}
                                </p>
                            </div>
                        </div>
                        <div className="mt-3">
                            <Button asChild variant="outline" size="sm" className="w-full">
                                <Link href="/dashboard">
                                    <Home className="mr-2 h-4 w-4" />
                                    Back to App
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="pl-64">
                {/* Breadcrumb */}
                <div className="bg-white border-b border-gray-200 px-6 py-3">
                    <nav className="flex" aria-label="Breadcrumb">
                        <ol className="flex items-center space-x-2">
                            <li>
                                <Link href="/admin/dashboard" className="text-gray-400 hover:text-gray-500">
                                    Admin
                                </Link>
                            </li>
                            <li>
                                <ChevronRight className="h-4 w-4 text-gray-400" />
                            </li>
                            <li>
                                <span className="text-gray-900 font-medium">Dashboard</span>
                            </li>
                        </ol>
                    </nav>
                </div>

                {/* Page Content */}
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </div>
    )
}
