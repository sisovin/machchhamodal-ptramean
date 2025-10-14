import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { revalidatePath } from 'next/cache'
import { Users, Plus, ArrowLeft, UserCheck, Tag } from 'lucide-react'

const prisma = new PrismaClient()

async function createAudience(formData: FormData, workspaceId: string) {
    'use server'

    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        throw new Error('Not authenticated')
    }

    const user = await getUserFromToken(accessToken)

    if (!user) {
        throw new Error('Invalid token')
    }

    // Check if user is member of workspace
    const membership = await prisma.workspaceMember.findFirst({
        where: {
            userId: user.id,
            workspaceId: workspaceId,
        },
    })

    if (!membership) {
        throw new Error('Access denied')
    }

    const name = formData.get('name') as string
    const tags = formData.get('tags') as string

    if (!name || name.trim().length === 0) {
        throw new Error('Audience name is required')
    }

    // Parse tags (comma-separated)
    const tagArray = tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0) : []

    // Create audience
    await prisma.audience.create({
        data: {
            name: name.trim(),
            tags: tagArray,
            ownerId: user.id,
            workspaceId: workspaceId,
        },
    })

    revalidatePath(`/workspace/${workspaceId}/audiences`)
}

interface WorkspaceAudiencesPageProps {
    params: { id: string }
}

export default async function WorkspaceAudiencesPage({ params }: WorkspaceAudiencesPageProps) {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        redirect('/login')
    }

    const user = await getUserFromToken(accessToken)

    if (!user) {
        redirect('/login')
    }

    // Check if user is member of workspace
    const membership = await prisma.workspaceMember.findFirst({
        where: {
            userId: user.id,
            workspaceId: params.id,
        },
        include: { workspace: true },
    })

    if (!membership) {
        redirect('/workspace/setup')
    }

    const workspace = membership.workspace

    // Get audiences for this workspace
    const audiences = await prisma.audience.findMany({
        where: { workspaceId: params.id },
        include: {
            _count: {
                select: { subscribers: true }
            }
        },
        orderBy: { createdAt: 'desc' }
    })

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-3">
                            <Button asChild variant="ghost" size="sm">
                                <Link href={`/workspace/${params.id}`}>
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to Workspace
                                </Link>
                            </Button>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                <Users className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">Audiences</h1>
                                <p className="text-sm text-gray-500">{workspace.name}</p>
                            </div>
                        </div>
                        <Button asChild className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                            <Link href={`/workspace/${params.id}/audiences/new`}>
                                <Plus className="w-4 h-4 mr-2" />
                                New Audience
                            </Link>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {audiences.length === 0 ? (
                    /* Empty State */
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">No audiences yet</h2>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Create your first audience to start building your subscriber list.
                        </p>
                        <Button asChild size="lg" className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                            <Link href={`/workspace/${params.id}/audiences/new`}>
                                <Plus className="w-5 h-5 mr-2" />
                                Create Your First Audience
                            </Link>
                        </Button>
                    </div>
                ) : (
                    /* Audiences Grid */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {audiences.map((audience) => (
                            <Card key={audience.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <CardTitle className="flex items-center justify-between">
                                        <span className="truncate">{audience.name}</span>
                                        <Badge variant="secondary">
                                            {audience._count.subscribers} subscribers
                                        </Badge>
                                    </CardTitle>
                                    <CardDescription>
                                        Created {new Date(audience.createdAt).toLocaleDateString()}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {audience.tags.length > 0 && (
                                            <div>
                                                <p className="text-sm font-medium text-gray-700 mb-2">Tags</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {audience.tags.slice(0, 3).map((tag, index) => (
                                                        <Badge key={index} variant="outline" className="text-xs">
                                                            <Tag className="w-3 h-3 mr-1" />
                                                            {tag}
                                                        </Badge>
                                                    ))}
                                                    {audience.tags.length > 3 && (
                                                        <Badge variant="outline" className="text-xs">
                                                            +{audience.tags.length - 3} more
                                                        </Badge>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                        <div className="flex space-x-2">
                                            <Button asChild variant="outline" size="sm" className="flex-1">
                                                <Link href={`/workspace/${params.id}/audiences/${audience.id}`}>
                                                    <UserCheck className="w-4 h-4 mr-2" />
                                                    Manage
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}
