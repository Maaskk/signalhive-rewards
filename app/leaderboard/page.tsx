import type { Metadata } from 'next'
import { Trophy, Crown, Users, Gift, Clock } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { leaderboard, challenges, fmtUsd, fmtNum } from '@/lib/data'
import type { Trader } from '@/lib/types'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Leaderboard & Challenges · SignalHive',
  description:
    'See the top-ranked traders by signal score and real PnL, and join sponsored monthly challenges.',
}

const tierColor: Record<Trader['tier'], string> = {
  Diamond: 'border-chart-2/40 text-chart-2',
  Platinum: 'border-primary/40 text-primary',
  Gold: 'border-chart-3/40 text-chart-3',
  Silver: 'border-border text-muted-foreground',
}

export default function LeaderboardPage() {
  const podium = leaderboard.slice(0, 3)
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Leaderboard</p>
          <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Ranked by signal score &amp; real performance
          </h1>
          <p className="mt-3 text-pretty text-muted-foreground">
            Rankings reflect verified, executed-trade results — not paper
            performance. Updated every scoring cycle.
          </p>
        </div>

        {/* Podium */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {podium.map((t, i) => (
            <div
              key={t.id}
              className={cn(
                'relative overflow-hidden rounded-2xl border bg-card p-6',
                i === 0 ? 'border-primary/50 sm:order-2' : 'border-border',
                i === 1 && 'sm:order-1',
                i === 2 && 'sm:order-3',
              )}
            >
              {i === 0 && (
                <Crown className="absolute right-4 top-4 size-5 text-primary" />
              )}
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/15 font-mono text-base font-semibold text-primary">
                  {initials(t.name)}
                </span>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.handle}</div>
                </div>
              </div>
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <div className="font-mono text-3xl font-semibold tabular text-primary">
                    #{t.rank}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Score {t.signalScore} · {t.accuracy}% acc
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-lg font-semibold tabular">
                    {fmtUsd(t.pnlUsd)}
                  </div>
                  <div className="text-xs text-muted-foreground">PnL</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full table */}
        <section className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-5 py-4">
            <Trophy className="size-4 text-primary" />
            <h2 className="font-semibold">Global rankings</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Rank</th>
                  <th className="px-5 py-3 font-medium">Trader</th>
                  <th className="px-5 py-3 font-medium">Tier</th>
                  <th className="px-5 py-3 text-right font-medium">Score</th>
                  <th className="px-5 py-3 text-right font-medium">Accuracy</th>
                  <th className="px-5 py-3 text-right font-medium">Preds</th>
                  <th className="px-5 py-3 text-right font-medium">PnL</th>
                  <th className="px-5 py-3 text-right font-medium">Rewards</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {leaderboard.map((t) => (
                  <tr key={t.id} className="transition-colors hover:bg-accent/40">
                    <td className="px-5 py-3 font-mono tabular text-muted-foreground">
                      #{t.rank}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex size-8 items-center justify-center rounded-full bg-secondary font-mono text-xs">
                          {initials(t.name)}
                        </span>
                        <div>
                          <div className="font-medium">{t.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {t.handle}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant="outline" className={cn('text-xs', tierColor[t.tier])}>
                        {t.tier}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular font-semibold text-primary">
                      {t.signalScore}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular">
                      {t.accuracy}%
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular text-muted-foreground">
                      {fmtNum(t.predictions)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular text-primary">
                      {fmtUsd(t.pnlUsd)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular text-muted-foreground">
                      {fmtNum(t.rewardCqxt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Challenges */}
        <section className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-medium text-primary">Challenges</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Sponsored monthly competitions
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {challenges.map((c) => (
              <div
                key={c.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{c.title}</h3>
                      <Badge
                        variant="outline"
                        className={cn(
                          'text-xs',
                          c.status === 'live'
                            ? 'border-primary/40 text-primary'
                            : 'border-border text-muted-foreground',
                        )}
                      >
                        {c.status === 'live' ? 'Live' : 'Upcoming'}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Sponsored by {c.sponsor} · {c.asset}
                    </p>
                  </div>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Gift className="size-5" />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
                  <Mini icon={Trophy} label="Prize" value={`${fmtNum(c.prizeCqxt)}`} />
                  <Mini icon={Users} label="Players" value={fmtNum(c.participants)} />
                  <Mini icon={Clock} label="Ends in" value={c.endsIn} />
                </div>

                {c.status === 'live' && (
                  <div className="mt-5">
                    <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
                      <span>Cycle progress</span>
                      <span className="font-mono tabular">{c.progress}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${c.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                <Button
                  className="mt-6 w-full"
                  variant={c.status === 'live' ? 'default' : 'outline'}
                >
                  {c.status === 'live' ? 'Join challenge' : 'Set reminder'}
                </Button>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

function Mini({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType
  label: string
  value: string
}) {
  return (
    <div className="rounded-lg border border-border bg-background px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Icon className="size-3.5" /> {label}
      </div>
      <div className="mt-1 font-mono tabular font-semibold">{value}</div>
    </div>
  )
}

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
}
