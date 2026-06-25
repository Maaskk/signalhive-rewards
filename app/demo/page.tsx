import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PredictionDemo } from '@/components/demo/prediction-demo'

export const metadata: Metadata = {
  title: 'Live Demo — Score a prediction · SignalHive',
  description:
    'Submit a market prediction and watch the SignalHive Signal Engine score it through the live pipeline in real time.',
}

export default function DemoPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" />
            Live scoring · Signal Engine v3
          </div>
          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Score a prediction in real time
          </h1>
          <p className="mt-3 text-pretty text-muted-foreground">
            This is the exact engine behind our platform and B2B API. Submit a
            market call below and watch it move through{' '}
            <span className="font-mono text-foreground">predictions_raw</span> →{' '}
            <span className="font-mono text-foreground">task_score</span> →
            selection, with a fully transparent factor breakdown.
          </p>
        </div>

        <div className="mt-10">
          <PredictionDemo />
        </div>

        <ApiNote />
      </main>
      <SiteFooter />
    </div>
  )
}

function ApiNote() {
  return (
    <section className="mt-14 grid gap-6 rounded-2xl border border-border bg-card/50 p-6 lg:grid-cols-2 lg:p-8">
      <div>
        <h2 className="text-lg font-semibold">Same engine, available as an API</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          FinTechs and schools call the same scoring endpoint to embed
          prediction grading into their own products. One POST request returns
          the signal score, factor breakdown and selection decision.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li>• Deterministic, explainable scoring</li>
          <li>• Sub-300ms response times</li>
          <li>• Webhooks on selection &amp; reward events</li>
        </ul>
      </div>
      <pre className="overflow-x-auto rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed text-muted-foreground">
        <code>{`POST /api/score
{
  "asset": "BTC/USD",
  "direction": "long",
  "horizon": "1W",
  "confidence": 72,
  "entryPrice": 61240,
  "targetPrice": 66800,
  "stopPrice": 59450,
  "rationale": "Reclaimed 61k support..."
}

→ 200 OK
{
  "result": {
    "signalScore": 84,
    "grade": "A",
    "selected": true,
    "riskReward": 3.11,
    "suggestedSizePct": 3.4
  }
}`}</code>
      </pre>
    </section>
  )
}
