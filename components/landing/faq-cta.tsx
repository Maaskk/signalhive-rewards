import Link from 'next/link'
import { Plus, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const FAQS = [
  {
    q: 'Do I need to deposit money to start?',
    a: 'No. You can submit and score predictions for free. Real trades are executed by the platform’s managed portfolio engine, and your reward is based on the realized performance of selected signals.',
  },
  {
    q: 'How is my prediction scored?',
    a: 'The Signal Engine combines five weighted factors — risk/reward geometry, thesis quality (NLP), confidence calibration, market-regime alignment and liquidity — into a single 0–100 score. The top 50% are selected for the portfolio.',
  },
  {
    q: 'How are rewards calculated?',
    a: 'When a selected signal is executed and closes profitably, your reward is derived from the actual net PnL, scaled by your contribution and a tier multiplier. Rewards are paid in USD value and CQXT credits.',
  },
  {
    q: 'What markets are supported?',
    a: 'Crypto majors, US equities, major FX pairs and index products. More instruments are added as broker and data coverage expands.',
  },
  {
    q: 'Can my school or company use SignalHive?',
    a: 'Yes. We offer private leagues for schools and trading clubs, plus a scoring & ranking API for FinTechs and research desks. See the institution plan or talk to our team.',
  },
]

export function FaqCta() {
  return (
    <>
      <section id="faq" className="scroll-mt-20 py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-medium text-primary">FAQ</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Questions, answered
            </h2>
          </div>

          <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card">
            {FAQS.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {f.q}
                  <Plus className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-primary/10 px-6 py-14 text-center sm:px-12">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 opacity-10"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 0%, var(--color-primary), transparent 60%)',
              }}
            />
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Your next call could be your best trade yet
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
              Score your first prediction in under a minute and see exactly how
              the engine grades your edge.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/demo">
                  Score a prediction <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/leaderboard">See the leaderboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
