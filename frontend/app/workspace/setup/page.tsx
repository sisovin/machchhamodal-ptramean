import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export default async function WorkspaceSetupPage() {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        redirect('/login')
    }

    const user = await getUserFromToken(accessToken)

    if (!user) {
        redirect('/login')
    }

    // Check if user already has workspaces
    const { PrismaClient } = await import('@prisma/client')
    const prisma = new PrismaClient()

    const workspaces = await prisma.workspaceMember.findMany({
        where: { userId: user.id },
        include: { workspace: true },
    })

    if (workspaces.length > 0) {
        // Redirect to first workspace
        redirect(`/workspace/${workspaces[0].workspaceId}`)
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Set up your workspace
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Create your first workspace to get started with Machchhamodal Ptramean
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <form className="space-y-6" action="/api/workspaces/create" method="post">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                Workspace Name
                            </label>
                            <div className="mt-1">
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="My Awesome Workspace"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="plan" className="block text-sm font-medium text-gray-700">
                                Plan
                            </label>
                            <div className="mt-1">
                                <select
                                    id="plan"
                                    name="plan"
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                >
                                    <option value="free">Free</option>
                                    <option value="pro">Pro</option>
                                    <option value="enterprise">Enterprise</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Create Workspace
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
