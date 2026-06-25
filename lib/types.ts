export type Direction = 'long' | 'short'
export type Horizon = '1D' | '1W' | '1M' | '3M'

export interface PredictionInput {
  asset: string
  direction: Direction
  horizon: Horizon
  confidence: number // 0-100
  entryPrice: number
  targetPrice: number
  stopPrice: number
  rationale: string
}

export interface ScoreFactor {
  key: string
  label: string
  value: number // 0-100
  weight: number // 0-1
  detail: string
}

export interface ScoreResult {
  signalScore: number // 0-100
  grade: 'A+' | 'A' | 'B' | 'C' | 'D'
  selected: boolean // top 50%
  percentile: number
  riskReward: number
  expectedEdgeBps: number
  suggestedSizePct: number
  factors: ScoreFactor[]
  verdict: string
  tags: string[]
}

export interface Trader {
  id: string
  rank: number
  name: string
  handle: string
  country: string
  accuracy: number
  signalScore: number
  predictions: number
  pnlUsd: number
  rewardCqxt: number
  streak: number
  tier: 'Diamond' | 'Platinum' | 'Gold' | 'Silver'
}

export interface Trade {
  id: string
  asset: string
  direction: Direction
  status: 'filled' | 'closed' | 'pending'
  entry: number
  exit: number | null
  qty: number
  pnlUsd: number
  rewardCqxt: number
  openedAt: string
  closedAt: string | null
}
