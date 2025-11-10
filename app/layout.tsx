import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Seeds of Change - A Story of Perseverance',
  description: 'An inspiring tale of transformation through innovation and determination',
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
