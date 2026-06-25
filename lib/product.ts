import {
  Activity,
  BellRing,
  BrainCircuit,
  Building2,
  Circle,
  Clock,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  LineChart,
  RefreshCcw,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react'

export type DagTaskState = 'success' | 'running' | 'queued'

export const businessMetrics = [
  {
    label: 'Launch funding need',
    value: '850k Dh',
    detail: '180k Dh founder equity, 500k Dh aid target, 170k Dh partners.',
  },
  {
    label: 'N+2 revenue target',
    value: '2.4M Dh',
    detail: 'Premium subscriptions, school licenses, B2B API and challenges.',
  },
  {
    label: 'Starting team',
    value: '4 -> 8',
    detail: 'Data, dev, finance, product and growth roles by year two.',
  },
  {
    label: 'Pipeline cadence',
    value: '15 min',
    detail: 'Predictions move from raw input to scored, selected signals.',
  },
]

export const revenueStreams = [
  'Premium trader subscriptions',
  'Sponsored monthly challenges',
  'School and bootcamp licenses',
  'SaaS/API for FinTechs and brokers',
  'Performance fees on generated gains',
]

export const customerSegments = [
  {
    icon: Users,
    title: 'Retail traders',
    body: 'Beginner and intermediate traders who want a transparent way to build a track record.',
  },
  {
    icon: GraduationCap,
    title: 'Schools & bootcamps',
    body: 'Finance, data and AI programs that need private leagues, challenges and performance reports.',
  },
  {
    icon: Building2,
    title: 'FinTech partners',
    body: 'Brokers and apps that want prediction scoring, ranking and rewards as an embedded API.',
  },
  {
    icon: Code2,
    title: 'Signal consumers',
    body: 'Research desks and creators that need a filtered, risk-aware collective signal book.',
  },
]

export const pipelineStages = [
  {
    icon: Database,
    title: 'Collect',
    detail: 'User predictions land in predictions_raw from the app and B2B API.',
  },
  {
    icon: BrainCircuit,
    title: 'Score',
    detail: 'task_score ranks predictions and writes the top 50% to portfolio_selected_predictions.',
  },
  {
    icon: LineChart,
    title: 'Size',
    detail: 'LiveCycleRunner reads scored predictions and runs the PortfolioEngine.',
  },
  {
    icon: Activity,
    title: 'Execute',
    detail: 'Execution Engine places broker orders from RabbitMQ trade_signal.created events.',
  },
  {
    icon: Trophy,
    title: 'Reward',
    detail: 'Closed-trade PnL becomes user_rewards with a transparent reward breakdown.',
  },
]

export const dagTasks: {
  id: string
  operator: string
  state: DagTaskState
  duration: string
  tries: number
  desc: string
  reads: string[]
  writes: string[]
  events: string[]
}[] = [
  {
    id: 'wait_for_new_predictions',
    operator: 'SqlSensor',
    state: 'success',
    duration: '00:00:00.998',
    tries: 1,
    desc: 'Waits until new user predictions exist before starting a scoring cycle.',
    reads: ['predictions_raw'],
    writes: [],
    events: [],
  },
  {
    id: 'task_score',
    operator: 'PythonOperator',
    state: 'success',
    duration: '00:00:02.854',
    tries: 1,
    desc: 'Scores, ranks and selects the top 50% of predictions for portfolio consideration.',
    reads: ['predictions_raw'],
    writes: ['scored_predictions', 'portfolio_selected_predictions'],
    events: [
      'prediction.scoring.started',
      'scoring.ended',
      'portfolio.selected(false)',
    ],
  },
  {
    id: 'task_portfolio',
    operator: 'PythonOperator',
    state: 'running',
    duration: '00:07:28',
    tries: 3,
    desc: 'Polls for trade_signals written by LiveCycleRunner, then publishes trade notifications.',
    reads: ['trade_signals'],
    writes: [],
    events: [
      'trade.signal.issued',
      'portfolio.selected(true)',
      'execution.events: trade_signal.created',
    ],
  },
  {
    id: 'task_execute',
    operator: 'PythonOperator',
    state: 'queued',
    duration: '—',
    tries: 0,
    desc: 'Notification bridge. It reads filled trades and publishes trade_filled once per order.',
    reads: ['filled_trades'],
    writes: ['user_events'],
    events: ['trade.filled'],
  },
  {
    id: 'task_reward',
    operator: 'PythonOperator',
    state: 'queued',
    duration: '—',
    tries: 0,
    desc: 'Computes user rewards from real closed-trade PnL and writes the reward ledger.',
    reads: ['closed_trades_pnl'],
    writes: ['user_rewards'],
    events: ['trade.pnl.recorded', 'reward.granted'],
  },
  {
    id: 'check_backlog_and_retrigger',
    operator: 'PythonOperator',
    state: 'queued',
    duration: '—',
    tries: 0,
    desc: 'Checks for unprocessed predictions and re-triggers the DAG when a backlog remains.',
    reads: ['predictions_raw'],
    writes: [],
    events: ['dag.retrigger.requested'],
  },
]

export const externalPipelineServices = [
  {
    icon: Cpu,
    title: 'LiveCycleRunner',
    owner: 'cq-portfolio service',
    body: 'The real trading decision-maker. It reads scored predictions, runs the PortfolioEngine, sizes risk and writes trade_signals.',
  },
  {
    icon: Activity,
    title: 'Execution Engine',
    owner: 'broker execution service',
    body: 'Consumes trade_signal.created messages, places orders through broker APIs, then writes filled_trades and closed_trades_pnl.',
  },
  {
    icon: BellRing,
    title: 'RabbitMQ events',
    owner: 'event backbone',
    body: 'Keeps scoring, selection, execution, PnL and reward events auditable across app, portfolio and broker services.',
  },
]

export const riskControls = [
  {
    icon: ShieldCheck,
    title: 'DAG does not trade',
    body: 'The Airflow DAG orchestrates and notifies. Order decisions stay inside LiveCycleRunner and the Execution Engine.',
  },
  {
    icon: Clock,
    title: '8-minute portfolio timeout',
    body: 'task_portfolio waits for LiveCycleRunner output and avoids publishing stale trade events when signals do not arrive.',
  },
  {
    icon: RefreshCcw,
    title: 'Snapshot freshness',
    body: 'Execution snapshots keep position sizing based on current open positions and available capital.',
  },
  {
    icon: Circle,
    title: 'Anti-duplication ledger',
    body: 'user_events prevents trade_filled and reward events from being published twice during DAG retriggers.',
  },
]

export const rewardAuditEvents = [
  {
    label: 'TRADE_SIGNAL_ISSUED',
    detail: 'Signal routed to execution.events as trade_signal.created.',
  },
  {
    label: 'TRADE_FILLED',
    detail: 'Filled order logged from filled_trades into user_events.',
  },
  {
    label: 'TRADE_PNL_RECORDED',
    detail: 'Closed trade writes gross/net PnL from closed_trades_pnl.',
  },
  {
    label: 'REWARD_GRANTED',
    detail: 'FinalRewardUsd and FinalRewardCqxt written to user_rewards.',
  },
]

export const platformTrustStats = [
  { label: 'Scored today', value: '12,480' },
  { label: 'Avg DAG run', value: '21m 34s' },
  { label: 'Signal SLA', value: '99.95%' },
  { label: 'Duplicate fills', value: '0' },
]
