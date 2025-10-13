import type { Metadata } from 'next'
import './styles/globals.css'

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
            <body>{children}</body>
        </html>
    )
}
