import type { PredictionInput, ScoreResult, ScoreFactor } from './types'

/**
 * SignalHive Signal Engine v3 (demo model)
 * ------------------------------------------------------------------
 * A transparent, deterministic scoring model that mirrors the
 * production `task_score` stage of the CapQuant pipeline. It turns a
 * raw user prediction into a measurable signal score from five
 * weighted factors, then ranks and selects the top 50%.
 *
 * The model runs fully locally so it can be demoed without any
 * external dependency, while behaving like the real scorer.
 */

const BULL_TERMS = [
  'breakout',
  'support',
  'accumulation',
  'uptrend',
  'golden cross',
  'higher low',
  'demand',
  'bullish',
  'oversold',
  'reversal',
]
const BEAR_TERMS = [
  'resistance',
  'breakdown',
  'distribution',
  'downtrend',
  'death cross',
  'lower high',
  'supply',
  'bearish',
  'overbought',
  'rejection',
]
const EVIDENCE_TERMS = [
  'rsi',
  'macd',
  'volume',
  'ema',
  'sma',
  'fibonacci',
  'vwap',
  'earnings',
  'macro',
  'cpi',
  'fed',
  'liquidity',
  'orderflow',
  'funding',
  'open interest',
  'catalyst',
  'guidance',
  'fundamental',
  'valuation',
  'momentum',
]

function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n))
}

function round(n: number, dp = 0) {
  const f = 10 ** dp
  return Math.round(n * f) / f
}

/** Rationale quality via lightweight NLP heuristics. */
function analyzeRationale(text: string, isLong: boolean) {
  const lower = text.toLowerCase()
  const words = lower.split(/\s+/).filter(Boolean)
  const evidence = EVIDENCE_TERMS.filter((t) => lower.includes(t))
  const aligned = (isLong ? BULL_TERMS : BEAR_TERMS).filter((t) =>
    lower.includes(t),
  )
  const conflicting = (isLong ? BEAR_TERMS : BULL_TERMS).filter((t) =>
    lower.includes(t),
  )

  // length sweet-spot: 25-90 words
  const lengthScore = clamp(
    words.length < 12
      ? words.length * 4
      : words.length > 120
        ? 100 - (words.length - 120) * 0.6
        : 70 + Math.min(words.length, 90) * 0.3,
  )
  const evidenceScore = clamp(evidence.length * 22)
  const directionScore = clamp(55 + aligned.length * 14 - conflicting.length * 18)

  const value = clamp(
    lengthScore * 0.25 + evidenceScore * 0.45 + directionScore * 0.3,
  )
  return { value, evidence, aligned, conflicting, words: words.length }
}

export function scorePrediction(input: PredictionInput): ScoreResult {
  const isLong = input.direction === 'long'
  const { entryPrice, targetPrice, stopPrice, confidence } = input

  // --- Risk / reward ---
  const reward = Math.abs(targetPrice - entryPrice)
  const risk = Math.abs(entryPrice - stopPrice)
  const riskReward = risk > 0 ? reward / risk : 0
  // direction sanity: target should be the right side of entry
  const directionValid = isLong
    ? targetPrice > entryPrice && stopPrice < entryPrice
    : targetPrice < entryPrice && stopPrice > entryPrice
  const rrScore = clamp(
    (directionValid ? 1 : 0.35) * (40 + Math.min(riskReward, 4) * 15),
  )

  // --- Rationale quality ---
  const rationale = analyzeRationale(input.rationale, isLong)

  // --- Confidence calibration ---
  // Reward conviction only when it is supported by R:R and evidence.
  const support = (rrScore + rationale.value) / 2
  const calibration = clamp(100 - Math.abs(confidence - support))

  // --- Market-regime alignment (deterministic pseudo-regime) ---
  const regime = regimeFor(input.asset)
  const regimeScore = clamp(
    50 + (isLong ? regime : -regime) * 45 + (directionValid ? 5 : -10),
  )

  // --- Liquidity / tradability of the asset ---
  const liquidity = liquidityFor(input.asset)

  const factors: ScoreFactor[] = [
    {
      key: 'rr',
      label: 'Risk / Reward Geometry',
      value: round(rrScore),
      weight: 0.26,
      detail: directionValid
        ? `R:R of ${round(riskReward, 2)} : 1 with consistent target/stop placement.`
        : 'Target or stop placed on the wrong side of entry for this direction.',
    },
    {
      key: 'rationale',
      label: 'Thesis Quality (NLP)',
      value: round(rationale.value),
      weight: 0.24,
      detail: `${rationale.evidence.length} evidence signals${
        rationale.evidence.length
          ? ` (${rationale.evidence.slice(0, 4).join(', ')})`
          : ''
      }, ${rationale.words} words${
        rationale.conflicting.length
          ? `, ${rationale.conflicting.length} conflicting cue(s)`
          : ''
      }.`,
    },
    {
      key: 'calibration',
      label: 'Confidence Calibration',
      value: round(calibration),
      weight: 0.2,
      detail: `Stated ${confidence}% vs. model-supported ${round(support)}%.`,
    },
    {
      key: 'regime',
      label: 'Market-Regime Alignment',
      value: round(regimeScore),
      weight: 0.18,
      detail: `${input.asset} regime reads ${
        regime > 0.15 ? 'bullish' : regime < -0.15 ? 'bearish' : 'neutral'
      } over the ${input.horizon} horizon.`,
    },
    {
      key: 'liquidity',
      label: 'Liquidity & Tradability',
      value: round(liquidity),
      weight: 0.12,
      detail:
        liquidity > 75
          ? 'Deep liquidity — signal can be executed with minimal slippage.'
          : 'Moderate liquidity — position sizing will be capped by the risk engine.',
    },
  ]

  const signalScore = round(
    factors.reduce((sum, f) => sum + f.value * f.weight, 0),
  )

  const grade: ScoreResult['grade'] =
    signalScore >= 85
      ? 'A+'
      : signalScore >= 72
        ? 'A'
        : signalScore >= 58
          ? 'B'
          : signalScore >= 45
            ? 'C'
            : 'D'

  // Top 50% selection threshold (production keeps the upper half).
  const selected = signalScore >= 58
  const percentile = clamp(round(signalScore * 0.98 + 2))
  const expectedEdgeBps = round((signalScore - 50) * 3.2)
  const suggestedSizePct = round(
    clamp((signalScore / 100) * (liquidity / 100) * 5, 0, 5) * (selected ? 1 : 0.4),
    1,
  )

  const tags: string[] = []
  if (riskReward >= 2.5 && directionValid) tags.push('High R:R')
  if (rationale.evidence.length >= 3) tags.push('Evidence-backed')
  if (calibration >= 80) tags.push('Well-calibrated')
  if (regimeScore >= 70) tags.push('Regime-aligned')
  if (!directionValid) tags.push('Invalid geometry')
  if (rationale.conflicting.length) tags.push('Mixed thesis')

  const verdict = selected
    ? `Signal accepted into the portfolio pool (top 50%). Routed to the LiveCycleRunner for sizing at ~${suggestedSizePct}% of book.`
    : `Below the selection threshold. Logged to predictions_raw for track-record calibration but not routed to execution.`

  return {
    signalScore,
    grade,
    selected,
    percentile,
    riskReward: round(riskReward, 2),
    expectedEdgeBps,
    suggestedSizePct,
    factors,
    verdict,
    tags,
  }
}

/** Stable pseudo-regime per asset, range roughly [-1, 1]. */
function regimeFor(asset: string): number {
  const h = hash(asset.toUpperCase())
  return Math.sin(h) * 0.7
}

function liquidityFor(asset: string): number {
  const majors = ['BTC/USD', 'ETH/USD', 'AAPL', 'TSLA', 'NVDA', 'SPY', 'EUR/USD', 'MSFT']
  if (majors.includes(asset.toUpperCase())) return 88 + (hash(asset) % 10)
  return 55 + (hash(asset) % 25)
}

function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) % 100000
  }
  return h
}

export const ASSET_PRESETS = [
  'BTC/USD',
  'ETH/USD',
  'AAPL',
  'TSLA',
  'NVDA',
  'SPY',
  'EUR/USD',
  'SOL/USD',
]
