import type { Metadata } from 'next'
import Link from 'next/link'
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Target,
  Activity,
  Coins,
  Flame,
  ArrowUpRight,
  BellRing,
  ShieldCheck,
} from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EquityChart, ScoreChart, ScoreGauge } from '@/components/dashboard/charts'
import {
  currentUser,
  recentTrades,
  assetAllocation,
  fmtUsd,
  fmtNum,
} from '@/lib/data'
import { platformTrustStats, rewardAuditEvents, riskControls } from '@/lib/product'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Dashboard · SignalHive',
  description: 'Your score, trades, PnL and rewards.',
}

export default function DashboardPage() {
  const u = currentUser
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/15 font-mono text-lg font-semibold text-primary">
              MH
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-semibold">{u.name}</h1>
                <Badge variant="secondary" className="gap-1">
                  <Flame className="size-3 text-primary" /> {u.tier}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {u.handle} · Global rank #{u.rank} · {u.streak}-week streak
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href="/demo">
              New prediction <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>

        {/* Stat cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Wallet}
            label="Total PnL"
            value={fmtUsd(u.pnlUsd)}
            sub="+12.4% this month"
            tone="pos"
          />
          <StatCard
            icon={Target}
            label="Prediction accuracy"
            value={`${u.accuracy}%`}
            sub="Top 5% of traders"
          />
          <StatCard
            icon={Activity}
            label="Predictions made"
            value={fmtNum(u.predictions)}
            sub="61% selected for portfolio"
          />
          <StatCard
            icon={Coins}
            label="Reward credits"
            value={`${fmtNum(u.rewardCqxt)} CQXT`}
            sub="≈ $4,920 value"
            tone="pos"
          />
        </div>

        {/* Equity + score */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Panel
            title="Equity curve"
            right={
              <span className="inline-flex items-center gap-1 font-mono text-sm text-primary">
                <TrendingUp className="size-4" /> +53.4%
              </span>
            }
          >
            <EquityChart />
          </Panel>
          <Panel title="Signal score">
            <ScoreGauge score={u.signalScore} />
            <div className="mt-2 border-t border-border pt-4">
              <p className="mb-2 text-xs text-muted-foreground">
                8-week trend
              </p>
              <ScoreChart />
            </div>
          </Panel>
        </div>

        {/* Trades + allocation */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Panel title="Recent trades" subtitle="Executed by the portfolio engine">
            <TradesTable />
          </Panel>
          <div className="space-y-6">
            <Panel title="Exposure by class">
              <div className="space-y-4">
                {assetAllocation.map((a) => (
                  <div key={a.asset}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span>{a.asset}</span>
                      <span className="font-mono tabular text-muted-foreground">
                        {a.value}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${a.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
            <RewardBreakdown />
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Panel title="Pipeline health" subtitle="Latest metapipeline cycle">
            <PipelineHealth />
          </Panel>
          <Panel title="Risk guardrails" subtitle="Controls before any broker order">
            <RiskGuardrails />
          </Panel>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  tone,
}: {
  icon: React.ElementType
  label: string
  value: string
  sub: string
  tone?: 'pos' | 'neg'
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <Icon className="size-4 text-muted-foreground" />
      </div>
      <div className="mt-3 font-mono text-2xl font-semibold tracking-tight tabular">
        {value}
      </div>
      <div
        className={cn(
          'mt-1 text-xs',
          tone === 'pos' ? 'text-primary' : 'text-muted-foreground',
        )}
      >
        {sub}
      </div>
    </div>
  )
}

function Panel({
  title,
  subtitle,
  right,
  children,
}: {
  title: string
  subtitle?: string
  right?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="font-semibold">{title}</h2>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {right}
      </div>
      {children}
    </section>
  )
}

function TradesTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs text-muted-foreground">
            <th className="pb-2 font-medium">Asset</th>
            <th className="pb-2 font-medium">Side</th>
            <th className="pb-2 font-medium">Status</th>
            <th className="pb-2 text-right font-medium">PnL</th>
            <th className="pb-2 text-right font-medium">Reward</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {recentTrades.map((t) => (
            <tr key={t.id}>
              <td className="py-3">
                <div className="font-medium">{t.asset}</div>
                <div className="font-mono text-xs text-muted-foreground">
                  {t.id}
                </div>
              </td>
              <td className="py-3">
                <span
                  className={cn(
                    'inline-flex items-center gap-1 text-xs font-medium',
                    t.direction === 'long' ? 'text-primary' : 'text-destructive',
                  )}
                >
                  {t.direction === 'long' ? (
                    <TrendingUp className="size-3" />
                  ) : (
                    <TrendingDown className="size-3" />
                  )}
                  {t.direction}
                </span>
              </td>
              <td className="py-3">
                <Badge
                  variant="outline"
                  className={cn(
                    'text-xs capitalize',
                    t.status === 'closed' && 'border-border text-muted-foreground',
                    t.status === 'filled' && 'border-primary/40 text-primary',
                    t.status === 'pending' && 'border-chart-3/40 text-chart-3',
                  )}
                >
                  {t.status}
                </Badge>
              </td>
              <td
                className={cn(
                  'py-3 text-right font-mono tabular',
                  t.pnlUsd > 0 && 'text-primary',
                  t.pnlUsd < 0 && 'text-destructive',
                )}
              >
                {t.pnlUsd === 0 ? '—' : fmtUsd(t.pnlUsd)}
              </td>
              <td className="py-3 text-right font-mono tabular text-muted-foreground">
                {t.rewardCqxt > 0 ? `${t.rewardCqxt}` : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function RewardBreakdown() {
  const rows = [
    ['Base contribution', '8,420 CQXT'],
    ['Tier multiplier (Platinum)', '×1.25'],
    ['Streak bonus', '+640 CQXT'],
    ['Challenge winnings', '+4,990 CQXT'],
  ]
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="font-semibold">Reward breakdown</h2>
      <p className="text-xs text-muted-foreground">Current cycle · paid on real PnL</p>
      <div className="mt-4 space-y-2.5 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between">
            <span className="text-muted-foreground">{k}</span>
            <span className="font-mono tabular">{v}</span>
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-border pt-3 font-semibold">
          <span>Total this cycle</span>
          <span className="font-mono tabular text-primary">14,050 CQXT</span>
        </div>
      </div>
    </section>
  )
}

function PipelineHealth() {
  return (
    <div>
      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
        {platformTrustStats.map((s) => (
          <div key={s.label} className="bg-background p-4">
            <div className="font-mono text-xl font-semibold tabular">
              {s.value}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium">
          <BellRing className="size-4 text-primary" />
          Reward audit trail
        </div>
        <div className="divide-y divide-border rounded-lg border border-border">
          {rewardAuditEvents.map((event) => (
            <div key={event.label} className="px-4 py-3">
              <div className="font-mono text-xs text-primary">{event.label}</div>
              <div className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {event.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function RiskGuardrails() {
  return (
    <div className="divide-y divide-border rounded-lg border border-border">
      {riskControls.map((control) => (
        <div key={control.title} className="flex gap-3 px-4 py-3">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <control.icon className="size-4" />
          </span>
          <div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <ShieldCheck className="size-3.5 text-primary" />
              {control.title}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {control.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
