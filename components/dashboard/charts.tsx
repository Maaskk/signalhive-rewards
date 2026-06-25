'use client'

import {
  Area,
  AreaChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  RadialBar,
  RadialBarChart,
  PolarAngleAxis,
} from 'recharts'
import { equityCurve, scoreHistory } from '@/lib/data'

const axis = {
  stroke: 'var(--color-muted-foreground)',
  fontSize: 11,
  tickLine: false,
  axisLine: false,
}

function ChartTooltip({
  active,
  payload,
  label,
  suffix = '',
  prefix = '',
}: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-xl">
      <div className="text-muted-foreground">{label}</div>
      <div className="font-mono font-semibold">
        {prefix}
        {Number(payload[0].value).toLocaleString('en-US')}
        {suffix}
      </div>
    </div>
  )
}

export function EquityChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={equityCurve} margin={{ left: 4, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="eq" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="date" {...axis} minTickGap={24} />
        <YAxis
          {...axis}
          width={48}
          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<ChartTooltip prefix="$" />} />
        <Area
          type="monotone"
          dataKey="equity"
          stroke="var(--color-primary)"
          strokeWidth={2}
          fill="url(#eq)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function ScoreChart() {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={scoreHistory} margin={{ left: 4, right: 8, top: 8 }}>
        <XAxis dataKey="week" {...axis} />
        <YAxis {...axis} width={28} domain={[50, 100]} />
        <Tooltip content={<ChartTooltip />} />
        <Line
          type="monotone"
          dataKey="score"
          stroke="var(--color-primary)"
          strokeWidth={2}
          dot={{ r: 3, fill: 'var(--color-primary)' }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

export function ScoreGauge({ score }: { score: number }) {
  const data = [{ name: 'score', value: score, fill: 'var(--color-primary)' }]
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={180}>
        <RadialBarChart
          data={data}
          innerRadius="72%"
          outerRadius="100%"
          startAngle={220}
          endAngle={-40}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar dataKey="value" cornerRadius={8} background={{ fill: 'var(--color-secondary)' }} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-4xl font-semibold tabular text-primary">
          {score}
        </span>
        <span className="text-xs text-muted-foreground">Signal score</span>
      </div>
    </div>
  )
}
