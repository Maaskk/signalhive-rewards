import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { customerSegments, revenueStreams } from '@/lib/product'

export function Business() {
  return (
    <section id="business" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-medium text-primary">For organizations</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              A SaaS and API layer for every serious prediction community.
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              The consumer app builds the network. Private leagues, school
              licenses, sponsored challenges and the scoring API turn that
              network into repeatable revenue.
            </p>

            <div className="mt-7 rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold">Revenue streams</h3>
              <ul className="mt-4 space-y-3">
                {revenueStreams.map((stream) => (
                  <li key={stream} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{stream}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Button asChild>
                <Link href="/#pricing">
                  Talk to sales <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/demo">See the API in action</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {customerSegments.map((segment) => (
              <div
                key={segment.title}
                className="rounded-xl border border-border bg-card p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <segment.icon className="size-5" />
                </span>
                <h3 className="mt-5 font-semibold">{segment.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {segment.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
