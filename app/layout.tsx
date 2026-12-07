import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/providers'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'FrameCraft - Design Visually. Export Production React Code.',
  description: 'Browser-based visual UI builder for React and Tailwind CSS. Build layouts visually, customize every property, and export clean production code.',
  keywords: ['visual builder', 'ui builder', 'react', 'tailwind css', 'design tool', 'code generator'],
  authors: [{ name: 'FrameCraft' }],
  creator: 'FrameCraft',
  openGraph: {
    type: 'website',
    title: 'FrameCraft - Visual UI Builder',
    description: 'Build beautiful UIs visually and export production React code',
    siteName: 'FrameCraft',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FrameCraft - Visual UI Builder',
    description: 'Build beautiful UIs visually and export production React code',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('framecraft-theme') || 'dark';
                document.documentElement.classList.add(theme);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
