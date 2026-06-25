import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  GitBranch,
  Trophy,
  Wallet,
  Activity,
  CheckCircle2,
  Loader2,
  Circle,
  ShieldCheck,
  Clock,
} from "lucide-react"
import {
  dagTasks,
  externalPipelineServices,
  pipelineStages,
  platformTrustStats,
  riskControls,
  type DagTaskState,
} from "@/lib/product"

export const metadata: Metadata = {
  title: "Data Pipeline",
  description:
    "Inside the SignalHive automated pipeline: from raw user predictions to scored signals, portfolio execution and rewards.",
}

const stateConfig: Record<
  DagTaskState,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  success: {
    label: "Success",
    className: "bg-success/15 text-success border-success/30",
    icon: CheckCircle2,
  },
  running: {
    label: "Running",
    className: "bg-primary/15 text-primary border-primary/30",
    icon: Loader2,
  },
  queued: {
    label: "No Status",
    className: "bg-muted text-muted-foreground border-border",
    icon: Circle,
  },
}

const statIcons = [Wallet, Activity, ShieldCheck, Trophy]

export default function PipelinePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-card/30">
          <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
            <Badge
              variant="outline"
              className="mb-4 border-primary/30 bg-primary/10 text-primary"
            >
              Infrastructure
            </Badge>
            <h1 className="max-w-3xl text-pretty text-3xl font-semibold tracking-tight md:text-5xl">
              An automated pipeline that turns the crowd into a single,
              tradable signal.
            </h1>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
              Every step from raw prediction to paid-out reward is orchestrated
              with Apache Airflow. Below is a live snapshot of our production DAG{" "}
              <span className="font-mono text-foreground">signalhive_rewards</span>{" "}
              running on a 15-minute schedule.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">Schedule</span>
                <span className="font-mono">*/15 * * * *</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm">
                <ShieldCheck className="h-4 w-4 text-success" />
                <span className="text-muted-foreground">Uptime</span>
                <span className="font-mono">99.95%</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm">
                <GitBranch className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">DAG Version</span>
                <span className="font-mono">v7</span>
              </div>
            </div>
          </div>
        </section>

        {/* Flow stages */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid gap-4 md:grid-cols-5">
            {pipelineStages.map((s, i) => (
              <div key={s.title} className="relative">
                <Card className="h-full border-border bg-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {s.detail}
                  </p>
                </Card>
                {i < pipelineStages.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-muted-foreground/40 md:block" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Live DAG run */}
        <section className="border-t border-border bg-card/30">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  Live DAG run
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Task instances for the most recent scheduled run.
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="flex h-2 w-2 animate-pulse rounded-full bg-primary" />
                <span className="font-mono text-muted-foreground">
                  scheduled__2026-05-10T12:45:00+00:00
                </span>
              </div>
            </div>

            <Card className="mt-6 overflow-hidden border-border bg-card p-0">
              {/* header row */}
              <div className="hidden grid-cols-12 gap-4 border-b border-border bg-muted/30 px-5 py-3 text-xs font-medium uppercase tracking-wide text-muted-foreground md:grid">
                <div className="col-span-4">Task ID</div>
                <div className="col-span-2">State</div>
                <div className="col-span-2">Operator</div>
                <div className="col-span-1 text-center">Try</div>
                <div className="col-span-3">Duration</div>
              </div>
              <div className="divide-y divide-border">
                {dagTasks.map((t) => {
                  const cfg = stateConfig[t.state]
                  const Icon = cfg.icon
                  return (
                    <div
                      key={t.id}
                      className="grid grid-cols-1 gap-3 px-5 py-4 transition-colors hover:bg-muted/20 md:grid-cols-12 md:items-center md:gap-4"
                    >
                      <div className="col-span-4 min-w-0">
                        <p className="truncate font-mono text-sm text-primary">
                          {t.id}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {t.desc}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {t.reads.map((item) => (
                            <Badge key={`read-${t.id}-${item}`} variant="secondary" className="text-[10px]">
                              read {item}
                            </Badge>
                          ))}
                          {t.writes.map((item) => (
                            <Badge key={`write-${t.id}-${item}`} variant="secondary" className="text-[10px]">
                              write {item}
                            </Badge>
                          ))}
                          {t.events.slice(0, 2).map((item) => (
                            <Badge key={`event-${t.id}-${item}`} variant="outline" className="text-[10px]">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <Badge
                          variant="outline"
                          className={`gap-1.5 font-medium ${cfg.className}`}
                        >
                          <Icon
                            className={`h-3 w-3 ${
                              t.state === "running" ? "animate-spin" : ""
                            }`}
                          />
                          {cfg.label}
                        </Badge>
                      </div>
                      <div className="col-span-2 font-mono text-sm text-muted-foreground">
                        {t.operator}
                      </div>
                      <div className="col-span-1 font-mono text-sm text-muted-foreground md:text-center">
                        {t.tries}
                      </div>
                      <div className="col-span-3 font-mono text-sm text-muted-foreground">
                        {t.duration}
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {platformTrustStats.map((s, i) => {
                const Icon = statIcons[i] ?? Activity
                return (
                  <Card key={s.label} className="border-border bg-card p-5">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Icon className="h-4 w-4" />
                      <span className="text-sm">{s.label}</span>
                    </div>
                    <p className="mt-2 font-mono text-2xl font-semibold tabular">
                      {s.value}
                    </p>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary">Ownership model</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
              Airflow coordinates the system. Trading logic stays in dedicated services.
            </h2>
            <p className="mt-3 text-muted-foreground">
              This separation matters: the DAG never decides or places trades.
              It waits, verifies, publishes events and records ledgers while
              portfolio sizing and broker execution run in services built for
              those jobs.
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {externalPipelineServices.map((service) => (
              <Card key={service.title} className="border-border bg-card p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <service.icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {service.owner}
                  </span>
                </div>
                <h3 className="mt-5 font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.body}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {riskControls.map((control) => (
              <div key={control.title} className="flex gap-3 rounded-xl border border-border bg-card p-5">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <control.icon className="size-4" />
                </span>
                <div>
                  <h3 className="font-semibold">{control.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {control.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech stack */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Built on a reliable stack
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              "Apache Airflow",
              "PostgreSQL",
              "Python",
              "Pandas / NumPy",
              "FastAPI",
              "Next.js",
              "Broker APIs",
              "Docker",
              "Prometheus",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-border bg-card px-4 py-2 font-mono text-sm text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
