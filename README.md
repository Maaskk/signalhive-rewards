# SignalHive Rewards

SignalHive is a prototype for turning structured market predictions into scored signals. A user enters a direction, price targets, time horizon, confidence and thesis. The app calculates an explainable score, ranks the signal and shows how it would move through a portfolio and rewards workflow.

All users, trades, prices, PnL and rewards in this repository are simulated. It is a product demo, not a brokerage or live trading system.

## What is included

- prediction form with a local scoring API
- factor-by-factor score explanation
- dashboard for simulated PnL, rewards and exposure
- leaderboard and challenge views
- pipeline view for scoring, selection, execution and reward events
- responsive Next.js interface

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Product overview |
| `/demo` | Submit and score a sample prediction |
| `/dashboard` | Review simulated performance and rewards |
| `/leaderboard` | Rankings and challenges |
| `/pipeline` | Inspect the signal workflow |
| `/api/score` | Local scoring endpoint |

## Scoring

The score is deterministic and implemented in [`lib/scoring.ts`](lib/scoring.ts). It considers confidence, risk-to-reward ratio, horizon and the completeness of the submitted thesis. The interface exposes the factors instead of presenting the result as a black box.

## Run locally

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>.

To check a production build:

```bash
pnpm lint
pnpm build
```

## Stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS
- Base UI and shadcn components
- Recharts

## Current limits

The repository has no broker connection, market-data feed, authentication or persistent database. The pipeline and financial results are demonstrations of the product flow.
