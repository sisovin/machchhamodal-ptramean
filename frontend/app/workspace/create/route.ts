import { NextRequest, NextResponse } from 'next/server'
import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { PrismaClient } from '@prisma/client'
import { redirect } from 'next/navigation'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
    try {
        const cookieStore = await cookies()
        const accessToken = cookieStore.get('accessToken')?.value

        if (!accessToken) {
            return NextResponse.redirect(new URL('/login', request.url))
        }

        const user = await getUserFromToken(accessToken)

        if (!user) {
            return NextResponse.redirect(new URL('/login', request.url))
        }

        const formData = await request.formData()
        const name = formData.get('name') as string

        if (!name || name.trim().length === 0) {
            return NextResponse.redirect(new URL('/workspace/create?error=Name is required', request.url))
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
            return NextResponse.redirect(new URL('/workspace/create?error=Workspace limit reached. Upgrade your plan to create more workspaces.', request.url))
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

        // Redirect to the new workspace
        return NextResponse.redirect(new URL(`/workspace/${workspace.id}`, request.url))

    } catch (error) {
        console.error('Workspace creation error:', error)
        return NextResponse.redirect(new URL('/workspace/create?error=Failed to create workspace', request.url))
    }
}

// Handle GET requests by redirecting to the page component
export async function GET() {
    return NextResponse.redirect(new URL('/workspace/create', 'http://localhost:3000'))
}