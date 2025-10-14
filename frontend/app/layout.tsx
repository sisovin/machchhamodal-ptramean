import type { Metadata } from 'next'
import '../styles/globals.css'
import ResponsiveLayout from '@/components/layout/Responsive'

export const metadata: Metadata = {
    title: 'Machchhamodal Ptramean',
    description: 'Newsletter and lead magnet platform',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body suppressHydrationWarning>
                <ResponsiveLayout>
                    {children}
                </ResponsiveLayout>
            </body>
        </html>
    )
}
