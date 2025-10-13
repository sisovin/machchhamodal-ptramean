import { logout } from '@/lib/auth-actions'

export async function POST() {
    await logout()
}
