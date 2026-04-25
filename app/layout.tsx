import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LenisProvider } from '@/components/lenis-provider'
import './globals.css'

const jetbrains = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'd&d.ai — The Operating System for businesses that think.',
  description:
    'Ένα σύστημα. Άπειροι AI agents. Ενοποιεί ERP, WMS, CRM και τα οδηγεί με νοημοσύνη — μέχρι να μην τα χρειάζεσαι πια.',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#06070D',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="el" className={jetbrains.variable}>
      <head>
        {/* Fontshare — Satoshi (body) + Gambarino (display, editorial) */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f%5B%5D=satoshi@400,500,700,900&f%5B%5D=gambarino@400&display=swap"
        />
        <style>{`
          :root {
            --font-satoshi: 'Satoshi', ui-sans-serif, system-ui, sans-serif;
            --font-gambarino: 'Gambarino', Georgia, 'Times New Roman', serif;
          }
        `}</style>
      </head>
      <body className="antialiased">
        <LenisProvider>{children}</LenisProvider>
        <Analytics />
      </body>
    </html>
  )
}
