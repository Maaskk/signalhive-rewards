import { NextResponse } from 'next/server'
import { scorePrediction } from '@/lib/scoring'
import type { PredictionInput } from '@/lib/types'

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<PredictionInput>

    if (
      !body.asset ||
      !body.direction ||
      !body.horizon ||
      typeof body.entryPrice !== 'number' ||
      typeof body.targetPrice !== 'number' ||
      typeof body.stopPrice !== 'number'
    ) {
      return NextResponse.json(
        { error: 'Invalid prediction payload.' },
        { status: 400 },
      )
    }

    const input: PredictionInput = {
      asset: body.asset,
      direction: body.direction,
      horizon: body.horizon,
      confidence: clampNum(body.confidence ?? 50, 0, 100),
      entryPrice: body.entryPrice,
      targetPrice: body.targetPrice,
      stopPrice: body.stopPrice,
      rationale: body.rationale ?? '',
    }

    const result = scorePrediction(input)

    // Simulate the scoring stage latency of the real pipeline.
    await new Promise((r) => setTimeout(r, 280))

    return NextResponse.json({
      result,
      meta: {
        engine: 'SignalHive Signal Engine v3',
        scoredAt: new Date().toISOString(),
        pipeline: 'metapipeline_dag.task_score',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Scoring failed.' }, { status: 500 })
  }
}

function clampNum(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}
