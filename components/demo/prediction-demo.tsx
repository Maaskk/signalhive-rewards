'use client'

import { useState } from 'react'
import {
  TrendingUp,
  TrendingDown,
  Sparkles,
  Loader2,
  CheckCircle2,
  XCircle,
  BellRing,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ASSET_PRESETS } from '@/lib/scoring'
import type { Direction, Horizon, ScoreResult } from '@/lib/types'
import { rewardAuditEvents } from '@/lib/product'
import { cn } from '@/lib/utils'

const STAGES = [
  { key: 'raw', label: 'predictions_raw', note: 'Prediction ingested' },
  { key: 'score', label: 'task_score', note: 'Scoring & ranking' },
  { key: 'portfolio', label: 'portfolio_selected', note: 'Top 50% selection' },
  { key: 'signal', label: 'trade_signal', note: 'Routed to risk engine' },
]

export function PredictionDemo() {
  const [asset, setAsset] = useState('BTC/USD')
  const [direction, setDirection] = useState<Direction>('long')
  const [horizon, setHorizon] = useState<Horizon>('1W')
  const [confidence, setConfidence] = useState(72)
  const [entry, setEntry] = useState('61240')
  const [target, setTarget] = useState('66800')
  const [stop, setStop] = useState('59450')
  const [rationale, setRationale] = useState(
    'BTC reclaimed the 61k support with rising volume and a bullish MACD cross on the 4h. Funding is neutral and ETF inflows resumed this week — momentum favors a breakout toward the prior high.',
  )

  const [loading, setLoading] = useState(false)
  const [activeStage, setActiveStage] = useState(-1)
  const [result, setResult] = useState<ScoreResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleScore() {
    setError(null)
    setResult(null)

    const entryPrice = Number(entry)
    const targetPrice = Number(target)
    const stopPrice = Number(stop)
    if (
      !Number.isFinite(entryPrice) ||
      !Number.isFinite(targetPrice) ||
      !Number.isFinite(stopPrice) ||
      entryPrice <= 0 ||
      targetPrice <= 0 ||
      stopPrice <= 0
    ) {
      setError('Enter valid positive prices for entry, target and stop.')
      return
    }

    setLoading(true)
    setActiveStage(0)

    // Animate pipeline stages for the live demo feel.
    const timers: ReturnType<typeof setTimeout>[] = []
    STAGES.forEach((_, i) => {
      timers.push(setTimeout(() => setActiveStage(i), i * 320))
    })

    try {
      const res = await fetch('/api/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          asset,
          direction,
          horizon,
          confidence,
          entryPrice,
          targetPrice,
          stopPrice,
          rationale,
        }),
      })
      if (!res.ok) throw new Error('Scoring failed')
      const data = await res.json()
      // ensure stage animation completes
      await new Promise((r) => setTimeout(r, STAGES.length * 320))
      setActiveStage(STAGES.length)
      setResult(data.result as ScoreResult)
    } catch {
      setError('Could not score the prediction. Check your inputs and retry.')
      setActiveStage(-1)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* ---------------- Form ---------------- */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-primary" />
          <h2 className="font-semibold">New prediction</h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Fill in your market call. The Signal Engine grades it in real time.
        </p>

        <div className="mt-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Asset">
              <Select value={asset} onValueChange={(v) => v && setAsset(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ASSET_PRESETS.map((a) => (
                    <SelectItem key={a} value={a}>
                      {a}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Horizon">
              <Select
                value={horizon}
                onValueChange={(v) => setHorizon(v as Horizon)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(['1D', '1W', '1M', '3M'] as Horizon[]).map((h) => (
                    <SelectItem key={h} value={h}>
                      {h}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <Field label="Direction">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDirection('long')}
                className={cn(
                  'flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-colors',
                  direction === 'long'
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border text-muted-foreground hover:text-foreground',
                )}
              >
                <TrendingUp className="size-4" /> Long
              </button>
              <button
                type="button"
                onClick={() => setDirection('short')}
                className={cn(
                  'flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-colors',
                  direction === 'short'
                    ? 'border-destructive bg-destructive/15 text-destructive'
                    : 'border-border text-muted-foreground hover:text-foreground',
                )}
              >
                <TrendingDown className="size-4" /> Short
              </button>
            </div>
          </Field>

          <div className="grid grid-cols-3 gap-3">
            <Field label="Entry">
              <Input
                inputMode="decimal"
                value={entry}
                onChange={(e) => setEntry(e.target.value)}
              />
            </Field>
            <Field label="Target">
              <Input
                inputMode="decimal"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
              />
            </Field>
            <Field label="Stop">
              <Input
                inputMode="decimal"
                value={stop}
                onChange={(e) => setStop(e.target.value)}
              />
            </Field>
          </div>

          <Field label={`Confidence — ${confidence}%`}>
            <input
              type="range"
              min={0}
              max={100}
              value={confidence}
              onChange={(e) => setConfidence(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-primary"
            />
          </Field>

          <Field label="Thesis / rationale">
            <Textarea
              rows={4}
              value={rationale}
              onChange={(e) => setRationale(e.target.value)}
              placeholder="Explain your edge: technicals, catalysts, macro context…"
            />
          </Field>

          <Button
            className="w-full"
            size="lg"
            onClick={handleScore}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Scoring…
              </>
            ) : (
              <>
                <Sparkles className="size-4" /> Score with Signal Engine
              </>
            )}
          </Button>
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>

      {/* ---------------- Result ---------------- */}
      <div className="space-y-4">
        <PipelineStrip activeStage={activeStage} />
        {result ? (
          <ResultCard result={result} asset={asset} direction={direction} />
        ) : (
          <EmptyResult loading={loading} />
        )}
      </div>
    </div>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  )
}

function PipelineStrip({ activeStage }: { activeStage: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
        {STAGES.map((s, i) => {
          const done = activeStage > i
          const active = activeStage === i
          return (
            <div key={s.key} className="flex items-center gap-2">
              <div
                className={cn(
                  'flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-colors',
                  done
                    ? 'border-primary/40 bg-primary/10 text-primary'
                    : active
                      ? 'border-primary bg-primary/15 text-primary'
                      : 'border-border text-muted-foreground',
                )}
              >
                {done ? (
                  <CheckCircle2 className="size-3.5" />
                ) : active ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <span className="size-1.5 rounded-full bg-current opacity-50" />
                )}
                <span className="font-mono">{s.label}</span>
              </div>
              {i < STAGES.length - 1 && (
                <span className="text-muted-foreground/40">→</span>
              )}
            </div>
          )
        })}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        The demo mirrors the production path: raw prediction, score/rank,
        portfolio selection and trade-signal routing.
      </p>
    </div>
  )
}

function EmptyResult({ loading }: { loading: boolean }) {
  return (
    <div className="flex h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 text-center">
      {loading ? (
        <>
          <Loader2 className="size-8 animate-spin text-primary" />
          <p className="mt-4 text-sm text-muted-foreground">
            Running through the scoring pipeline…
          </p>
        </>
      ) : (
        <>
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Sparkles className="size-6" />
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Your signal score and full factor breakdown will appear here.
          </p>
        </>
      )}
    </div>
  )
}

function ResultCard({
  result,
  asset,
  direction,
}: {
  result: ScoreResult
  asset: string
  direction: Direction
}) {
  const projectedReward = result.selected
    ? Math.max(80, Math.round(result.signalScore * result.suggestedSizePct * 8))
    : 0
  const auditEvents = result.selected
    ? rewardAuditEvents
    : [
        {
          label: 'PREDICTION_LOGGED',
          detail:
            'Saved to predictions_raw for track-record calibration, but not routed to the portfolio or broker.',
        },
      ]

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border p-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold">{asset}</span>
            <Badge
              variant="outline"
              className={cn(
                'gap-1',
                direction === 'long'
                  ? 'border-primary/40 text-primary'
                  : 'border-destructive/40 text-destructive',
              )}
            >
              {direction === 'long' ? (
                <TrendingUp className="size-3" />
              ) : (
                <TrendingDown className="size-3" />
              )}
              {direction.toUpperCase()}
            </Badge>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Scored by SignalHive Signal Engine v3
          </p>
        </div>
        <div className="text-right">
          <div
            className={cn(
              'font-mono text-4xl font-semibold tabular',
              result.selected ? 'text-primary' : 'text-foreground',
            )}
          >
            {result.signalScore}
          </div>
          <div className="text-xs text-muted-foreground">
            Grade {result.grade} · top {100 - result.percentile + 1}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 divide-x divide-y divide-border border-b border-border sm:grid-cols-4 sm:divide-y-0">
        <Metric label="Risk : reward" value={`${result.riskReward} : 1`} />
        <Metric
          label="Expected edge"
          value={`${result.expectedEdgeBps > 0 ? '+' : ''}${result.expectedEdgeBps} bps`}
          tone={result.expectedEdgeBps >= 0 ? 'pos' : 'neg'}
        />
        <Metric label="Suggested size" value={`${result.suggestedSizePct}%`} />
        <Metric
          label="Reward preview"
          value={projectedReward ? `${projectedReward} CQXT` : 'not routed'}
          tone={projectedReward ? 'pos' : undefined}
        />
      </div>

      <div className="space-y-3 p-6">
        {result.factors.map((f) => (
          <div key={f.key}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{f.label}</span>
              <span className="font-mono tabular">{f.value}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${f.value}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{f.detail}</p>
          </div>
        ))}
      </div>

      {result.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 px-6 pb-4">
          {result.tags.map((t) => (
            <Badge key={t} variant="secondary" className="text-xs">
              {t}
            </Badge>
          ))}
        </div>
      )}

      <div className="border-t border-border p-6">
        <div className="flex items-center gap-2">
          <BellRing className="size-4 text-primary" />
          <h3 className="text-sm font-semibold">Event trail</h3>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {auditEvents.map((event) => (
            <div key={event.label} className="rounded-lg border border-border bg-background p-3">
              <p className="font-mono text-xs text-primary">{event.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {event.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        className={cn(
          'flex items-start gap-3 border-t border-border p-5',
          result.selected ? 'bg-primary/10' : 'bg-secondary/40',
        )}
      >
        {result.selected ? (
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
        ) : (
          <XCircle className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
        )}
        <div>
          <p
            className={cn(
              'text-sm font-medium',
              result.selected ? 'text-primary' : 'text-foreground',
            )}
          >
            {result.selected
              ? 'Selected for the portfolio pool'
              : 'Below selection threshold'}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            {result.verdict}
          </p>
        </div>
      </div>
    </div>
  )
}

function Metric({
  label,
  value,
  tone,
}: {
  label: string
  value: string
  tone?: 'pos' | 'neg'
}) {
  return (
    <div className="px-4 py-4 text-center">
      <div
        className={cn(
          'font-mono text-lg font-semibold tabular',
          tone === 'pos' && 'text-primary',
          tone === 'neg' && 'text-destructive',
        )}
      >
        {value}
      </div>
      <div className="mt-0.5 text-[11px] text-muted-foreground">{label}</div>
    </div>
  )
}
