import { logout } from '@/lib/auth-actions'
import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
    await logout()
}
