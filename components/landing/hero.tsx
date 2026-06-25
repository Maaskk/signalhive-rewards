import Link from 'next/link'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sparkline } from '@/components/sparkline'
import { platformStats } from '@/lib/data'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)',
        }}
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:px-8 lg:pb-24 lg:pt-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Signal Engine v3 is live — 15-minute scoring cycles
          </div>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Predict the markets.
            <br />
            Earn from real{' '}
            <span className="text-primary">performance.</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            SignalHive turns your market calls into measurable signals. Our AI
            engine scores every prediction, the best 50% are executed by a live
            portfolio engine, and you earn rewards from the real profit they
            generate.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/demo">
                Score a prediction <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/dashboard">Open product dashboard</Link>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {[
              'No capital required to start',
              'Transparent scoring',
              'Rewards on real PnL',
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroPanel />
      </div>

      <div className="border-y border-border/70 bg-card/30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border/70 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { label: 'Active traders', value: platformStats.traders },
            { label: 'Predictions scored', value: platformStats.predictionsScored },
            { label: 'Signals executed', value: platformStats.signalsExecuted },
            { label: 'Rewards paid out', value: platformStats.rewardsPaid },
          ].map((s) => (
            <div key={s.label} className="px-4 py-6">
              <div className="font-mono text-2xl font-semibold tracking-tight tabular sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HeroPanel() {
  return (
    <div className="relative">
      <div className="rounded-2xl border border-border bg-card p-4 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-primary" />
            <span className="text-sm font-medium">Signal scored</span>
          </div>
          <span className="rounded-md bg-primary/15 px-2 py-0.5 font-mono text-xs text-primary">
            task_score
          </span>
        </div>

        <div className="flex items-center justify-between py-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold">BTC/USD</span>
              <span className="inline-flex items-center gap-1 rounded-md bg-primary/15 px-1.5 py-0.5 text-xs text-primary">
                <TrendingUp className="size-3" /> LONG
              </span>
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              1W horizon · R:R 3.1 : 1
            </div>
          </div>
          <div className="text-right">
            <div className="font-mono text-3xl font-semibold text-primary tabular">
              88
            </div>
            <div className="text-xs text-muted-foreground">Signal score</div>
          </div>
        </div>

        <div className="space-y-2.5">
          {[
            ['Risk / reward geometry', 91],
            ['Thesis quality (NLP)', 84],
            ['Confidence calibration', 86],
            ['Regime alignment', 79],
          ].map(([label, val]) => (
            <div key={label as string}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-mono tabular">{val}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${val}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-lg border border-primary/30 bg-primary/10 px-3 py-2.5">
          <span className="text-sm font-medium text-primary">
            Selected for portfolio
          </span>
          <span className="font-mono text-xs text-primary">top 12%</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg border border-border bg-background px-3 py-2">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <ShieldCheck className="size-3.5 text-primary" />
              Risk gate
            </div>
            <div className="mt-1 font-mono text-foreground tabular">
              max 3.4% book
            </div>
          </div>
          <div className="rounded-lg border border-border bg-background px-3 py-2">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Activity className="size-3.5 text-primary" />
              Reward event
            </div>
            <div className="mt-1 font-mono text-foreground tabular">
              user_rewards
            </div>
          </div>
        </div>
      </div>

      {/* Floating reward chip */}
      <div className="absolute -bottom-5 -left-4 hidden rounded-xl border border-border bg-card p-3 shadow-xl shadow-black/40 sm:block">
        <div className="flex items-center gap-3">
          <Sparkline data={[3, 4, 3.6, 5, 4.8, 6.2, 7, 6.6, 8.1]} width={88} height={34} />
          <div>
            <div className="flex items-center gap-1 font-mono text-sm font-semibold text-primary">
              +$1,176 <ArrowUpRight className="size-3.5" />
            </div>
            <div className="text-[11px] text-muted-foreground">realized PnL</div>
          </div>
        </div>
      </div>
    </div>
  )
}
