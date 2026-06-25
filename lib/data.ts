import type { Trader, Trade } from './types'

export const leaderboard: Trader[] = [
  { id: 'u1', rank: 1, name: 'Amine Kabbaj', handle: '@quantamine', country: 'MA', accuracy: 71.4, signalScore: 88, predictions: 412, pnlUsd: 48210, rewardCqxt: 19840, streak: 9, tier: 'Diamond' },
  { id: 'u2', rank: 2, name: 'Lena Ortiz', handle: '@lenatrades', country: 'ES', accuracy: 68.9, signalScore: 86, predictions: 388, pnlUsd: 41560, rewardCqxt: 17220, streak: 6, tier: 'Diamond' },
  { id: 'u3', rank: 3, name: 'Yuki Tanaka', handle: '@yuki_fx', country: 'JP', accuracy: 67.2, signalScore: 84, predictions: 503, pnlUsd: 39870, rewardCqxt: 16110, streak: 4, tier: 'Platinum' },
  { id: 'u4', rank: 4, name: 'Marcus Hale', handle: '@halestorm', country: 'US', accuracy: 65.8, signalScore: 82, predictions: 297, pnlUsd: 33420, rewardCqxt: 14050, streak: 7, tier: 'Platinum' },
  { id: 'u5', rank: 5, name: 'Sofia Rossi', handle: '@sofiamacro', country: 'IT', accuracy: 64.1, signalScore: 80, predictions: 351, pnlUsd: 29980, rewardCqxt: 12640, streak: 2, tier: 'Platinum' },
  { id: 'u6', rank: 6, name: 'David Chen', handle: '@dchen_alpha', country: 'SG', accuracy: 63.5, signalScore: 79, predictions: 268, pnlUsd: 27110, rewardCqxt: 11380, streak: 3, tier: 'Gold' },
  { id: 'u7', rank: 7, name: 'Nadia Khoury', handle: '@nadiacharts', country: 'LB', accuracy: 62.7, signalScore: 78, predictions: 222, pnlUsd: 24360, rewardCqxt: 10210, streak: 5, tier: 'Gold' },
  { id: 'u8', rank: 8, name: 'Tom Becker', handle: '@beckerbtc', country: 'DE', accuracy: 61.9, signalScore: 77, predictions: 309, pnlUsd: 22480, rewardCqxt: 9540, streak: 1, tier: 'Gold' },
  { id: 'u9', rank: 9, name: 'Priya Nair', handle: '@priyaquant', country: 'IN', accuracy: 60.4, signalScore: 75, predictions: 198, pnlUsd: 19920, rewardCqxt: 8330, streak: 4, tier: 'Gold' },
  { id: 'u10', rank: 10, name: 'Leo Martin', handle: '@leomarkets', country: 'FR', accuracy: 59.8, signalScore: 74, predictions: 245, pnlUsd: 18470, rewardCqxt: 7720, streak: 2, tier: 'Silver' },
]

// The signed-in demo user
export const currentUser: Trader = {
  id: 'me', rank: 4, name: 'Marcus Hale', handle: '@halestorm', country: 'US',
  accuracy: 65.8, signalScore: 82, predictions: 297, pnlUsd: 33420,
  rewardCqxt: 14050, streak: 7, tier: 'Platinum',
}

export const recentTrades: Trade[] = [
  { id: 'TRD-9241', asset: 'BTC/USD', direction: 'long', status: 'closed', entry: 61240, exit: 64180, qty: 0.4, pnlUsd: 1176, rewardCqxt: 412, openedAt: '2026-06-09', closedAt: '2026-06-12' },
  { id: 'TRD-9238', asset: 'NVDA', direction: 'long', status: 'closed', entry: 121.3, exit: 118.9, qty: 60, pnlUsd: -144, rewardCqxt: 0, openedAt: '2026-06-08', closedAt: '2026-06-11' },
  { id: 'TRD-9230', asset: 'ETH/USD', direction: 'long', status: 'closed', entry: 3380, exit: 3612, qty: 3.2, pnlUsd: 742, rewardCqxt: 268, openedAt: '2026-06-06', closedAt: '2026-06-10' },
  { id: 'TRD-9224', asset: 'EUR/USD', direction: 'short', status: 'closed', entry: 1.0921, exit: 1.0843, qty: 100000, pnlUsd: 780, rewardCqxt: 281, openedAt: '2026-06-04', closedAt: '2026-06-09' },
  { id: 'TRD-9251', asset: 'TSLA', direction: 'long', status: 'filled', entry: 178.4, exit: null, qty: 40, pnlUsd: 318, rewardCqxt: 0, openedAt: '2026-06-13', closedAt: null },
  { id: 'TRD-9255', asset: 'SOL/USD', direction: 'long', status: 'pending', entry: 146.2, exit: null, qty: 70, pnlUsd: 0, rewardCqxt: 0, openedAt: '2026-06-14', closedAt: null },
]

// Equity curve (cumulative PnL) over the last weeks
export const equityCurve = [
  { date: 'Apr 14', equity: 10000, pnl: 0 },
  { date: 'Apr 21', equity: 10420, pnl: 420 },
  { date: 'Apr 28', equity: 10180, pnl: -240 },
  { date: 'May 05', equity: 11240, pnl: 1060 },
  { date: 'May 12', equity: 12110, pnl: 870 },
  { date: 'May 19', equity: 11880, pnl: -230 },
  { date: 'May 26', equity: 13020, pnl: 1140 },
  { date: 'Jun 02', equity: 13760, pnl: 740 },
  { date: 'Jun 09', equity: 14920, pnl: 1160 },
  { date: 'Jun 14', equity: 15342, pnl: 422 },
]

export const scoreHistory = [
  { week: 'W1', score: 64 },
  { week: 'W2', score: 67 },
  { week: 'W3', score: 71 },
  { week: 'W4', score: 69 },
  { week: 'W5', score: 74 },
  { week: 'W6', score: 78 },
  { week: 'W7', score: 80 },
  { week: 'W8', score: 82 },
]

export const assetAllocation = [
  { asset: 'Crypto', value: 46 },
  { asset: 'US Equities', value: 31 },
  { asset: 'FX', value: 15 },
  { asset: 'Indices', value: 8 },
]

export interface Challenge {
  id: string
  title: string
  sponsor: string
  prizeCqxt: number
  participants: number
  endsIn: string
  status: 'live' | 'upcoming'
  asset: string
  progress: number
}

export const challenges: Challenge[] = [
  { id: 'c1', title: 'June Crypto Conviction Cup', sponsor: 'OKX Ventures', prizeCqxt: 50000, participants: 1840, endsIn: '11d', status: 'live', asset: 'Crypto majors', progress: 62 },
  { id: 'c2', title: 'Earnings Season Alpha', sponsor: 'Nasdaq Labs', prizeCqxt: 35000, participants: 1210, endsIn: '4d', status: 'live', asset: 'US Equities', progress: 81 },
  { id: 'c3', title: 'FX Macro Masters', sponsor: 'OANDA', prizeCqxt: 28000, participants: 760, endsIn: '18d', status: 'live', asset: 'Major FX', progress: 34 },
  { id: 'c4', title: 'Q3 Index Forecast League', sponsor: 'CME Group', prizeCqxt: 60000, participants: 0, endsIn: '21d', status: 'upcoming', asset: 'Global Indices', progress: 0 },
]

export const platformStats = {
  traders: '38,400+',
  predictionsScored: '2.1M',
  signalsExecuted: '184k',
  rewardsPaid: '$1.9M',
}

export function fmtUsd(n: number): string {
  const sign = n < 0 ? '-' : ''
  const abs = Math.abs(n)
  return `${sign}$${abs.toLocaleString('en-US', { maximumFractionDigits: abs < 100 ? 2 : 0 })}`
}

export function fmtNum(n: number): string {
  return n.toLocaleString('en-US')
}
