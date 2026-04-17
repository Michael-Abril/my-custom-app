import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Custom App',
  description: 'A custom app built with Claude Code and deployed via Varity',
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
