import { ArrowRight, CheckCircle2, Landmark, ShieldCheck } from 'lucide-react'
import {
  businessMetrics,
  platformTrustStats,
  revenueStreams,
} from '@/lib/product'

export function InvestmentCase() {
  return (
    <section className="border-y border-border bg-card/30 py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:px-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Landmark className="size-3.5" />
            Business plan ready
          </div>
          <h2 className="mt-4 max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Built like a FinTech product, not a one-page prototype.
          </h2>
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            SignalHive Rewards connects the user-facing prediction app with a
            revenue model, Airflow pipeline, portfolio service and reward ledger
            that can be shown to schools, FinTech partners and investors.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {businessMetrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-border bg-background p-4">
                <p className="text-xs text-muted-foreground">{m.label}</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular">
                  {m.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          <div className="rounded-xl border border-border bg-background p-6">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-primary" />
              <h3 className="font-semibold">Revenue engine</h3>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {revenueStreams.map((stream, i) => (
                <div
                  key={stream}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2.5 text-sm"
                >
                  <span>{stream}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background p-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" />
              <h3 className="font-semibold">Operating proof</h3>
            </div>
            <div className="mt-5 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
              {platformTrustStats.map((s) => (
                <div key={s.label} className="bg-card p-4">
                  <p className="font-mono text-xl font-semibold tabular">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <ArrowRight className="size-4 text-primary" />
              Data model follows the supplied Airflow pipeline and reward-flow
              documents.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
