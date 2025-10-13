import { createWorkspace } from '@/lib/workspace-actions'
import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
    const formData = await request.formData()
    const result = await createWorkspace(formData)

    if (result.error) {
        return Response.json({ error: result.error }, { status: 400 })
    }

    // Redirect to workspace
    return Response.redirect(new URL(`/workspace/${result.workspace!.id}`, request.url))
}
