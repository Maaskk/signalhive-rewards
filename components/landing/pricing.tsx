import Link from 'next/link'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const PLANS = [
  {
    name: 'Starter',
    price: '$0',
    cadence: '/forever',
    desc: 'For traders getting started with prediction scoring.',
    features: [
      '5 scored predictions / day',
      'Public leaderboard access',
      'Basic dashboard',
      'Rewards on real PnL',
    ],
    cta: 'Start free',
    href: '/demo',
    highlight: false,
  },
  {
    name: 'Premium',
    price: '$29',
    cadence: '/month',
    desc: 'For active traders who want the full edge.',
    features: [
      'Unlimited scored predictions',
      'Advanced factor breakdowns',
      'Priority portfolio routing',
      'Sponsored challenge access',
      '1.4× reward multiplier',
    ],
    cta: 'Go Premium',
    href: '/demo',
    highlight: true,
  },
  {
    name: 'Institution',
    price: 'Custom',
    cadence: '',
    desc: 'SaaS & API for schools, FinTechs and desks.',
    features: [
      'Scoring & ranking API',
      'White-label & private leagues',
      'Signal data feed',
      'SLA & dedicated support',
    ],
    cta: 'Talk to sales',
    href: '/#business',
    highlight: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Pricing</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Simple plans. Real upside.
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Start free and only pay when you want more scoring power and a
            higher reward multiplier.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={cn(
                'relative flex flex-col rounded-2xl border bg-card p-7',
                p.highlight
                  ? 'border-primary shadow-lg shadow-primary/10'
                  : 'border-border',
              )}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  Most popular
                </span>
              )}
              <h3 className="font-semibold">{p.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-semibold tracking-tight">
                  {p.price}
                </span>
                <span className="text-sm text-muted-foreground">
                  {p.cadence}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-7"
                variant={p.highlight ? 'default' : 'outline'}
                asChild
              >
                <Link href={p.href}>{p.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
