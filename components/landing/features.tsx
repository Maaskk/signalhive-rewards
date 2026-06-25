import Link from 'next/link'
import {
  Gauge,
  ShieldCheck,
  Workflow,
  Coins,
  Users,
  Eye,
  ArrowRight,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Gauge,
    title: 'Transparent signal scoring',
    body: 'Five weighted factors, fully explained. No black box — see exactly why a prediction scored the way it did.',
  },
  {
    icon: Workflow,
    title: 'Automated trade pipeline',
    body: 'An Airflow-orchestrated pipeline scores, ranks, sizes and executes signals end-to-end with full auditability.',
  },
  {
    icon: ShieldCheck,
    title: 'Institutional risk engine',
    body: 'A live portfolio engine manages exposure, position sizing and drawdown before any order reaches the broker.',
  },
  {
    icon: Coins,
    title: 'Rewards on real performance',
    body: 'Earnings are computed from realized PnL — not vanity metrics. Paid in USD value and CQXT reward credits.',
  },
  {
    icon: Users,
    title: 'Collective intelligence',
    body: 'Thousands of traders, one signal book. The crowd surfaces edges no single desk could find alone.',
  },
  {
    icon: Eye,
    title: 'Track record that compounds',
    body: 'Your accuracy and calibration build a verifiable history that lifts your score and reward multiplier over time.',
  },
]

export function Features() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary">Platform</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything you need to turn insight into income
            </h2>
          </div>
          <Link
            href="/pipeline"
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
          >
            Explore the architecture <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-card p-7">
              <span className="flex size-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <f.icon className="size-5" />
              </span>
              <h3 className="mt-5 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
