import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Team Task Scheduler',
  description: 'Intelligent team task scheduling with AI-powered rescheduling',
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
