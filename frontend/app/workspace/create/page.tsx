import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowLeft, Building2, Save, AlertTriangle } from 'lucide-react'
import { PrismaClient } from '@prisma/client'
import { revalidatePath } from 'next/cache'

const prisma = new PrismaClient()

async function createWorkspace(formData: FormData) {
    'use server'

    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        throw new Error('Not authenticated')
    }

    const user = await getUserFromToken(accessToken)

    if (!user) {
        throw new Error('User not found')
    }

    const name = formData.get('name') as string

    if (!name || name.trim().length === 0) {
        throw new Error('Name is required')
    }

    // Check current workspace count and plan limits
    const existingWorkspaces = await prisma.workspaceMember.findMany({
        where: { userId: user.id },
        include: { workspace: true },
    })

    const planLimits = {
        free: 1,
        pro: 5,
        enterprise: 50
    }

    const userPlan = existingWorkspaces.length > 0 ? existingWorkspaces[0].workspace.plan : 'free'
    const currentWorkspaceCount = existingWorkspaces.length
    const maxWorkspaces = planLimits[userPlan as keyof typeof planLimits] || 1

    if (currentWorkspaceCount >= maxWorkspaces) {
        throw new Error('Workspace limit reached. Upgrade your plan to create more workspaces.')
    }

    // Create the workspace
    const workspace = await prisma.workspace.create({
        data: {
            name: name.trim(),
        },
    })

    // Add the creator as a workspace member with admin role
    await prisma.workspaceMember.create({
        data: {
            userId: user.id,
            workspaceId: workspace.id,
            role: 'admin',
        },
    })

    // Revalidate the workspace page
    revalidatePath('/workspace')

    // Redirect to the new workspace
    redirect(`/workspace/${workspace.id}`)
}

export default async function CreateWorkspacePage({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined }
}) {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        redirect('/login')
    }

    const user = await getUserFromToken(accessToken)

    if (!user) {
        redirect('/login')
    }

    // Get error from URL params (for backward compatibility)
    const params = await searchParams
    const error = typeof params.error === 'string' ? params.error : null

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
                                <Building2 className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">Create Workspace</h1>
                                <p className="text-sm text-gray-500">Set up a new workspace for your newsletters</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl">Workspace Details</CardTitle>
                        <CardDescription>
                            Create a new workspace to organize your audiences, campaigns, and newsletters.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form action={createWorkspace} className="space-y-6">
                            {error && (
                                <Alert variant="destructive">
                                    <AlertTriangle className="h-4 w-4" />
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-sm font-medium">
                                    Workspace Name *
                                </Label>
                                <Input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    placeholder="Enter workspace name"
                                    className="w-full"
                                />
                                <p className="text-xs text-gray-500">
                                    Choose a descriptive name for your workspace
                                </p>
                            </div>

                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <h4 className="text-sm font-medium text-blue-900 mb-2">What happens next?</h4>
                                <ul className="text-sm text-blue-800 space-y-1">
                                    <li>• Your workspace will be created and ready to use</li>
                                    <li>• You&apos;ll be added as an admin member</li>
                                    <li>• You can start importing subscribers and creating audiences</li>
                                    <li>• Set up your first email campaign</li>
                                    <li>• Configure analytics and tracking</li>
                                </ul>
                            </div>

                            <div className="flex space-x-4 pt-4">
                                <Button asChild variant="outline" className="flex-1">
                                    <Link href="/workspace">
                                        Cancel
                                    </Link>
                                </Button>
                                <Button
                                    type="submit"
                                    className="flex-1 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
                                >
                                    <Save className="w-4 h-4 mr-2" />
                                    Create Workspace
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
