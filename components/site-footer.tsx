import Link from 'next/link'
import { Logo } from './logo'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { href: '/demo', label: 'Live Demo' },
      { href: '/dashboard', label: 'Dashboard' },
      { href: '/leaderboard', label: 'Leaderboard' },
      { href: '/pipeline', label: 'Signal Pipeline' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/#how', label: 'How it works' },
      { href: '/#pricing', label: 'Pricing' },
      { href: '/#business', label: 'For schools & FinTechs' },
      { href: '/#faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '/pipeline', label: 'Architecture' },
      { href: '/#how', label: 'Scoring methodology' },
      { href: '/demo', label: 'API reference' },
      { href: '/#', label: 'Status' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Collective-intelligence trading. Predict the markets, get scored
              by our signal engine, and earn from real executed performance.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SignalHive Rewards. All rights reserved.</p>
          <p className="max-w-xl text-pretty">
            Risk disclosure: trading involves substantial risk of loss. Signal
            scores are model estimates, not investment advice. Past performance
            does not guarantee future results.
          </p>
        </div>
      </div>
    </footer>
  )
}
