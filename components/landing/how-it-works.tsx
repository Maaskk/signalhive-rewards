import { PenLine, BrainCircuit, LineChart, Trophy } from 'lucide-react'

const STEPS = [
  {
    icon: PenLine,
    step: '01',
    title: 'Submit a prediction',
    body: 'Pick an asset, a direction, a horizon and your entry, target and stop. Add a short thesis explaining your edge.',
  },
  {
    icon: BrainCircuit,
    step: '02',
    title: 'The engine scores it',
    body: 'Our Signal Engine grades risk/reward, thesis quality, confidence calibration and regime alignment into one score.',
  },
  {
    icon: LineChart,
    step: '03',
    title: 'Top signals get traded',
    body: 'The best 50% are routed to a live portfolio engine that sizes positions, manages risk and executes real orders.',
  },
  {
    icon: Trophy,
    step: '04',
    title: 'You earn from real PnL',
    body: 'When a trade closes profitably, your reward is computed from the actual realized performance and paid out.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">How it works</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            From a market call to a real reward in four steps
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Every prediction flows through the same transparent pipeline — the
            same one that powers our institutional partners.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="group relative rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <s.icon className="size-5" />
                </span>
                <span className="font-mono text-sm text-muted-foreground">
                  {s.step}
                </span>
              </div>
              <h3 className="mt-5 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
