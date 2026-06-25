import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'SignalHive Rewards — Predict the markets. Earn from real performance.',
  description:
    'SignalHive is a collective-intelligence FinTech platform. Submit market predictions, get them scored by our AI signal engine, and earn rewards based on real, executed trading performance.',
  generator: 'v0.app',
  keywords: [
    'fintech',
    'trading signals',
    'market predictions',
    'collective intelligence',
    'trading rewards',
    'portfolio engine',
  ],
  openGraph: {
    title: 'SignalHive Rewards',
    description:
      'Turn your market predictions into measurable, reward-bearing signals.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0c0e12',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-background font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
