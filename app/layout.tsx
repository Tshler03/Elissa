import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Elisaa — Cafe & Bar',
  description: 'Where every cup tells a story',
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