import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Settings, Mail, Shield, Database, Key, Bell } from 'lucide-react'

async function updateSystemSettings(formData: FormData) {
    'use server'

    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        throw new Error('Not authenticated')
    }

    const user = await getUserFromToken(accessToken)

    if (!user || !user.roles.includes('admin')) {
        throw new Error('Access denied')
    }

    // In a real application, you would save these to a database
    // For now, we'll just simulate the update
    const settings = {
        siteName: formData.get('siteName'),
        siteDescription: formData.get('siteDescription'),
        contactEmail: formData.get('contactEmail'),
        allowRegistration: formData.get('allowRegistration') === 'on',
        requireEmailVerification: formData.get('requireEmailVerification') === 'on',
        maintenanceMode: formData.get('maintenanceMode') === 'on',
    }

    console.log('System settings updated:', settings)
}

export default async function AdminSettingsPage() {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        redirect('/login')
    }

    const user = await getUserFromToken(accessToken)

    if (!user || !user.roles.includes('admin')) {
        redirect('/dashboard')
    }

    // Mock system settings - in a real app, these would come from database
    const systemSettings = {
        siteName: 'Machchhamodal Ptramean',
        siteDescription: 'Newsletter and audience management platform',
        contactEmail: 'admin@machchhamondal-ptrmean.test',
        allowRegistration: true,
        requireEmailVerification: true,
        maintenanceMode: false,
        smtpHost: 'smtp.gmail.com',
        smtpPort: '587',
        smtpUser: 'noreply@machchhamondal-ptrmean.test',
        emailFromName: 'Machchhamodal Ptramean',
        maxFileSize: '10MB',
        allowedFileTypes: '.jpg,.png,.pdf,.doc,.docx',
        backupFrequency: 'daily',
        logRetention: '30 days',
    }

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
                    <p className="text-muted-foreground">
                        Configure system-wide settings and preferences
                    </p>
                </div>
                <Badge variant="secondary" className="px-3 py-1">
                    <Shield className="mr-2 h-4 w-4" />
                    Super Admin Access
                </Badge>
            </div>

            <Tabs defaultValue="general" className="space-y-6">
                <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="email">Email</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                    <TabsTrigger value="storage">Storage</TabsTrigger>
                    <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Settings className="mr-2 h-5 w-5" />
                                General Settings
                            </CardTitle>
                            <CardDescription>
                                Basic system configuration and site information
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form action={updateSystemSettings} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="siteName">Site Name</Label>
                                        <Input
                                            id="siteName"
                                            name="siteName"
                                            defaultValue={systemSettings.siteName}
                                            placeholder="Your site name"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="contactEmail">Contact Email</Label>
                                        <Input
                                            id="contactEmail"
                                            name="contactEmail"
                                            type="email"
                                            defaultValue={systemSettings.contactEmail}
                                            placeholder="admin@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="siteDescription">Site Description</Label>
                                    <Input
                                        id="siteDescription"
                                        name="siteDescription"
                                        defaultValue={systemSettings.siteDescription}
                                        placeholder="Brief description of your site"
                                    />
                                </div>

                                <Separator />

                                <div className="space-y-4">
                                    <h4 className="text-sm font-medium">User Registration</h4>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="allowRegistration">Allow New Registrations</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Allow new users to create accounts
                                            </p>
                                        </div>
                                        <Switch
                                            id="allowRegistration"
                                            name="allowRegistration"
                                            defaultChecked={systemSettings.allowRegistration}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="requireEmailVerification">Require Email Verification</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Users must verify their email before accessing the platform
                                            </p>
                                        </div>
                                        <Switch
                                            id="requireEmailVerification"
                                            name="requireEmailVerification"
                                            defaultChecked={systemSettings.requireEmailVerification}
                                        />
                                    </div>
                                </div>

                                <Separator />

                                <div className="space-y-4">
                                    <h4 className="text-sm font-medium">System Status</h4>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Put the site in maintenance mode (admins can still access)
                                            </p>
                                        </div>
                                        <Switch
                                            id="maintenanceMode"
                                            name="maintenanceMode"
                                            defaultChecked={systemSettings.maintenanceMode}
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <Button type="submit">Save Changes</Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="email" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Mail className="mr-2 h-5 w-5" />
                                Email Configuration
                            </CardTitle>
                            <CardDescription>
                                Configure SMTP settings for sending emails
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="smtpHost">SMTP Host</Label>
                                        <Input
                                            id="smtpHost"
                                            defaultValue={systemSettings.smtpHost}
                                            placeholder="smtp.example.com"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="smtpPort">SMTP Port</Label>
                                        <Input
                                            id="smtpPort"
                                            defaultValue={systemSettings.smtpPort}
                                            placeholder="587"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="smtpUser">SMTP Username</Label>
                                    <Input
                                        id="smtpUser"
                                        defaultValue={systemSettings.smtpUser}
                                        placeholder="noreply@example.com"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="smtpPassword">SMTP Password</Label>
                                    <Input
                                        id="smtpPassword"
                                        type="password"
                                        placeholder="••••••••"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="emailFromName">From Name</Label>
                                    <Input
                                        id="emailFromName"
                                        defaultValue={systemSettings.emailFromName}
                                        placeholder="Your Company Name"
                                    />
                                </div>

                                <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                                    <div>
                                        <h4 className="font-medium">Test Email Configuration</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Send a test email to verify your SMTP settings
                                        </p>
                                    </div>
                                    <Button variant="outline">Send Test Email</Button>
                                </div>

                                <div className="flex justify-end">
                                    <Button>Save Email Settings</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="security" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Shield className="mr-2 h-5 w-5" />
                                Security Settings
                            </CardTitle>
                            <CardDescription>
                                Configure security policies and authentication settings
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <h4 className="text-sm font-medium">Password Policy</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="minPasswordLength">Minimum Password Length</Label>
                                        <Input id="minPasswordLength" type="number" defaultValue="8" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="passwordExpiry">Password Expiry (days)</Label>
                                        <Input id="passwordExpiry" type="number" defaultValue="90" />
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h4 className="text-sm font-medium">Session Management</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                                        <Input id="sessionTimeout" type="number" defaultValue="60" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                                        <Input id="maxLoginAttempts" type="number" defaultValue="5" />
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h4 className="text-sm font-medium">Two-Factor Authentication</h4>
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label htmlFor="require2FA">Require 2FA for Admins</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Force two-factor authentication for administrator accounts
                                        </p>
                                    </div>
                                    <Switch id="require2FA" defaultChecked />
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <Button>Save Security Settings</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="storage" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Database className="mr-2 h-5 w-5" />
                                Storage & Files
                            </CardTitle>
                            <CardDescription>
                                Configure file upload limits and storage settings
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="maxFileSize">Maximum File Size</Label>
                                    <Input
                                        id="maxFileSize"
                                        defaultValue={systemSettings.maxFileSize}
                                        placeholder="10MB"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="allowedFileTypes">Allowed File Types</Label>
                                    <Input
                                        id="allowedFileTypes"
                                        defaultValue={systemSettings.allowedFileTypes}
                                        placeholder=".jpg,.png,.pdf"
                                    />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h4 className="text-sm font-medium">Storage Usage</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Used Storage</span>
                                        <span>2.4 GB / 10 GB</span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2">
                                        <div className="bg-primary h-2 rounded-full w-1/4"></div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <Button>Save Storage Settings</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="maintenance" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Key className="mr-2 h-5 w-5" />
                                System Maintenance
                            </CardTitle>
                            <CardDescription>
                                Database maintenance, backups, and system cleanup
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="backupFrequency">Backup Frequency</Label>
                                    <Input
                                        id="backupFrequency"
                                        defaultValue={systemSettings.backupFrequency}
                                        placeholder="daily"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="logRetention">Log Retention Period</Label>
                                    <Input
                                        id="logRetention"
                                        defaultValue={systemSettings.logRetention}
                                        placeholder="30 days"
                                    />
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h4 className="text-sm font-medium">Maintenance Actions</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Button variant="outline" className="justify-start">
                                        <Database className="mr-2 h-4 w-4" />
                                        Run Database Optimization
                                    </Button>
                                    <Button variant="outline" className="justify-start">
                                        <Key className="mr-2 h-4 w-4" />
                                        Clear Cache
                                    </Button>
                                    <Button variant="outline" className="justify-start">
                                        <Bell className="mr-2 h-4 w-4" />
                                        Send System Notification
                                    </Button>
                                    <Button variant="outline" className="justify-start">
                                        <Shield className="mr-2 h-4 w-4" />
                                        Security Audit
                                    </Button>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <Button>Save Maintenance Settings</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
