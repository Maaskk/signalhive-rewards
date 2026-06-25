# SignalHive Rewards

SignalHive Rewards is a FinTech/SaaS prototype that turns market predictions from users into scored trading signals, selects the best ideas, routes them through a portfolio engine, and rewards contributors based on real trading performance.

This README is written as a complete handoff document for someone preparing a project report.

## Short Summary For The Report

SignalHive Rewards is a collective-intelligence trading platform. Users submit predictions about financial markets, including an asset, direction, horizon, entry price, target price, stop price, confidence level, and rationale. The platform scores each prediction using a transparent signal engine, ranks the predictions, selects the top 50%, and sends the strongest ideas to a portfolio workflow. When a selected signal produces realized profit, the user receives rewards based on the actual PnL and their performance contribution.

The project combines:

- A user-facing web app for predictions, dashboards, leaderboard, and challenges.
- A scoring engine that explains why a prediction receives a specific score.
- An Airflow-style pipeline that moves predictions through scoring, portfolio selection, execution notification, and rewards.
- A business model based on premium subscriptions, school licenses, sponsored challenges, B2B API access, and performance fees.

Important: this current app is a polished demo/MVP prototype. The trading data, users, rewards, and market performance shown in the interface are simulated for demonstration and reporting purposes.

## Project Identity

Project name: SignalHive Rewards

Category: FinTech, SaaS, data/AI, financial prediction, gamification, trading rewards

Main idea: transform user market predictions into measurable, ranked, portfolio-ready trading signals.

Target users:

- Beginner and intermediate traders
- Finance, data, and AI students
- Trading clubs and bootcamps
- FinTech apps and brokers
- Financial content creators
- Research desks interested in collective market signals

## Problem

Many people share market opinions online, but most predictions are not structured, measured, ranked, or connected to real performance. This creates several problems:

- Traders cannot easily prove their prediction quality.
- Communities lack transparent leaderboards based on real performance.
- Schools and trading clubs need better tools for practical finance exercises.
- FinTechs may want prediction-scoring features without building their own engine.
- Market ideas are often judged by popularity instead of risk-adjusted results.

## Proposed Solution

SignalHive Rewards solves this by creating a structured prediction and reward system:

1. Users submit market predictions.
2. The platform scores predictions using transparent factors.
3. The system ranks predictions and selects the top 50%.
4. Selected predictions are converted into portfolio signals.
5. The execution flow tracks fills and closed-trade PnL.
6. Rewards are calculated from real performance.
7. Users can view score, trades, PnL, rewards, leaderboard rank, and challenge progress.

## Core Value Proposition

For users:

- No capital required to start.
- Transparent scoring instead of black-box ranking.
- A public track record based on prediction quality.
- Rewards linked to real PnL.
- Leaderboards, tiers, streaks, badges, and sponsored challenges.

For organizations:

- Schools can run private trading leagues.
- FinTechs can embed scoring and ranking through an API.
- Brokers can add gamified prediction features.
- Research desks can access a filtered signal book.

## Main Features In The Current App

### Landing Page

Route: `/`

Purpose:

- Presents the SignalHive Rewards concept.
- Explains the user journey from prediction to reward.
- Shows product credibility and business metrics.
- Introduces the B2B/SaaS business model.
- Shows pricing and FAQ sections.

Important sections:

- Hero with live signal score preview.
- How it works.
- Platform features.
- Organization/business segment.
- Investment/business-plan section.
- Pricing.
- FAQ and call to action.

### Live Demo

Route: `/demo`

Purpose:

- Lets a user submit a sample market prediction.
- Scores the prediction in real time through the local scoring API.
- Shows the signal score, grade, expected edge, suggested size, reward preview, factor breakdown, tags, and event trail.

Prediction inputs:

- Asset
- Direction: long or short
- Horizon: 1D, 1W, 1M, 3M
- Entry price
- Target price
- Stop price
- Confidence
- Thesis/rationale

Output:

- Signal score from 0 to 100
- Grade: A+, A, B, C, or D
- Selection decision
- Risk/reward ratio
- Expected edge in basis points
- Suggested position size
- Reward preview
- Explanation for each scoring factor
- Event trail such as trade signal issued, trade filled, PnL recorded, and reward granted

### Dashboard

Route: `/dashboard`

Purpose:

- Simulates the logged-in user dashboard.
- Shows the user's performance, rewards, recent trades, exposure, pipeline health, and risk guardrails.

Displayed metrics:

- Total PnL
- Prediction accuracy
- Number of predictions
- Reward credits
- Equity curve
- Signal score trend
- Recent trades
- Asset allocation
- Reward breakdown
- Pipeline health
- Reward audit trail
- Risk controls

### Leaderboard And Challenges

Route: `/leaderboard`

Purpose:

- Shows ranked traders by score and performance.
- Displays sponsored monthly trading challenges.

Includes:

- Podium for top 3 traders
- Full leaderboard table
- Trader tiers
- Accuracy
- PnL
- Rewards
- Monthly challenges
- Sponsors
- Prize pools

### Data Pipeline

Route: `/pipeline`

Purpose:

- Explains how predictions move through the backend pipeline.
- Matches the Airflow-style orchestration described in the project pipeline document.

Important idea:

The Airflow DAG coordinates and notifies. It does not directly execute trades. Trading decisions and broker execution are handled by dedicated services.

## Technical Stack

Frontend:

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/Base UI components
- lucide-react icons
- Recharts for charts

Backend/API in this prototype:

- Next.js API route: `/api/score`
- Local deterministic scoring engine in `lib/scoring.ts`

Data:

- Static demo data in `lib/data.ts`
- Shared product/pipeline/business data in `lib/product.ts`

Deployment target:

- Can be deployed as a Next.js app, for example on Vercel.

## Project Structure

```text
app/
  page.tsx                  Landing page
  demo/page.tsx             Live prediction scoring demo page
  dashboard/page.tsx        User dashboard page
  leaderboard/page.tsx      Leaderboard and challenges page
  pipeline/page.tsx         Data pipeline explanation page
  api/score/route.ts        API endpoint for scoring predictions

components/
  landing/                  Landing page sections
  demo/prediction-demo.tsx  Interactive scoring demo component
  dashboard/charts.tsx      Charts for dashboard
  ui/                       Shared UI components
  site-header.tsx           Main navigation
  site-footer.tsx           Footer
  logo.tsx                  SignalHive logo

lib/
  scoring.ts                Signal scoring logic
  data.ts                   Demo users, trades, leaderboard, charts
  product.ts                Business model, pipeline, risk and reward data
  types.ts                  TypeScript data types
  utils.ts                  Utility functions

public/
  Static assets and icons
```

## Scoring Engine

File: `lib/scoring.ts`

The scoring engine is a local deterministic model used for the demo. It mirrors the production `task_score` concept.

It evaluates predictions using five weighted factors:

1. Risk / Reward Geometry
   - Checks whether target and stop are placed correctly.
   - Calculates risk/reward ratio.

2. Thesis Quality
   - Uses simple NLP-style keyword analysis.
   - Looks for evidence terms such as RSI, MACD, volume, funding, macro, earnings, liquidity, and momentum.
   - Checks whether the language aligns with long or short direction.

3. Confidence Calibration
   - Compares the user's confidence with model-supported confidence.
   - Rewards realistic confidence.

4. Market-Regime Alignment
   - Uses a deterministic pseudo-regime per asset.
   - Checks if the prediction direction matches the asset regime.

5. Liquidity And Tradability
   - Gives stronger scores to more liquid assets.
   - Caps less liquid assets through risk sizing.

Selection rule:

- Predictions with a signal score of 58 or higher are selected.
- This represents the "top 50%" concept from the business model.

## Pipeline Architecture

SignalHive Rewards is inspired by an Airflow-based pipeline with three main parts:

1. metapipeline_dag
2. LiveCycleRunner
3. Execution Engine

### End-To-End Flow

```text
User prediction
-> predictions_raw
-> scored_predictions
-> portfolio_selected_predictions
-> LiveCycleRunner
-> PortfolioEngine
-> trade_signals
-> Execution Engine
-> filled_trades
-> closed_trades_pnl
-> user_rewards
```

### Airflow DAG Tasks

`wait_for_new_predictions`

- Operator: SqlSensor
- Reads: predictions_raw
- Purpose: waits until fresh user predictions exist.

`task_score`

- Operator: PythonOperator
- Reads: predictions_raw
- Writes: scored_predictions, portfolio_selected_predictions
- Events: prediction.scoring.started, scoring.ended, portfolio.selected(false)
- Purpose: scores predictions, ranks them, and selects the top 50%.

`task_portfolio`

- Operator: PythonOperator
- Reads: trade_signals
- Events: trade.signal.issued, portfolio.selected(true), execution.events: trade_signal.created
- Purpose: waits for trade signals produced by LiveCycleRunner.
- Important: this task does not decide trades itself.

`task_execute`

- Operator: PythonOperator
- Reads: filled_trades
- Writes: user_events
- Events: trade.filled
- Purpose: acts as a notification bridge after the Execution Engine fills orders.
- Important: it does not directly place broker orders.

`task_reward`

- Operator: PythonOperator
- Reads: closed_trades_pnl
- Writes: user_rewards
- Events: trade.pnl.recorded, reward.granted
- Purpose: calculates rewards from real closed-trade PnL.

`check_backlog_and_retrigger`

- Operator: PythonOperator
- Reads: predictions_raw
- Purpose: checks if more unprocessed predictions exist and re-triggers the DAG if needed.

### External Services

LiveCycleRunner:

- Reads scored predictions.
- Runs the PortfolioEngine.
- Decides sizing and risk.
- Writes trade_signals.
- Publishes trade orders to RabbitMQ.

Execution Engine:

- Consumes RabbitMQ `trade_signal.created` events.
- Places broker orders.
- Writes filled_trades after fills.
- Writes closed_trades_pnl after trade closure.
- Sends portfolio snapshots back so sizing is based on fresh state.

RabbitMQ:

- Connects scoring, portfolio selection, execution, PnL, and reward events.
- Keeps the system auditable and event-driven.

## Risk And Trust Controls

The app highlights several controls that make the system more credible:

- The DAG does not directly trade.
- LiveCycleRunner handles portfolio sizing.
- Execution Engine handles broker execution.
- task_portfolio has an 8-minute timeout.
- Portfolio snapshots prevent stale sizing decisions.
- user_events prevents duplicate trade-filled and reward events.
- Reward events are linked to closed-trade PnL.

## Business Model

Revenue streams:

- Premium trader subscriptions
- Sponsored monthly challenges
- School and bootcamp licenses
- SaaS/API for FinTechs and brokers
- Performance fees on generated gains

Business-plan metrics used in the app:

- Launch funding need: 850,000 DH
- Founder equity contribution: 180,000 DH
- Aid requested: 500,000 DH
- Other funding sources: 170,000 DH
- Forecast revenue at N+2: 2,400,000 DH
- Starting team: 4 project members
- Forecast team size at N+2: 8 employees

## Business Model Canvas Summary

### Key Partners

- Brokers and trading APIs
- Market data providers
- Cloud, DevOps, and security providers
- Finance and compliance experts
- Schools, finance clubs, and FinTech partners

### Key Activities

- Collect user predictions
- Score and rank predictions
- Select the top 50%
- Generate portfolio signals
- Track execution, PnL, and rewards
- Animate challenges and community

### Value Proposition

- Transform predictions into measurable signals
- Select the best ideas automatically
- Provide dashboards for score, trades, PnL, and rewards
- Reward users based on real performance
- Offer SaaS/API services for schools and FinTechs

### Customer Relationships

- Simple onboarding and tutorials
- Rankings and performance badges
- Sponsored monthly challenges
- Chat/community support
- Transparent risk and performance reports

### Channels

- Web app, then mobile app
- LinkedIn, TikTok, and Instagram finance content
- Live demos and webinars
- School and trading club partnerships
- B2B FinTech partnerships

### Customer Segments

- Beginner and intermediate traders
- Finance, data, and AI students
- Financial market enthusiasts
- Financial content creators
- Schools, bootcamps, and FinTechs

### Cost Structure

- Platform development and maintenance
- Cloud, monitoring, and databases
- Market data and broker APIs
- Security, legal, and compliance
- Marketing, support, and rewards budget

### Revenue Structure

- Premium subscriptions
- Sponsored challenges
- School and training licenses
- SaaS/API B2B contracts
- Performance fees on generated gains

## How To Run The Project

Requirements:

- Node.js
- Corepack / pnpm

Install dependencies:

```bash
corepack pnpm install
```

Start development server:

```bash
corepack pnpm dev
```

Open:

```text
http://127.0.0.1:3000
```

Production build:

```bash
corepack pnpm build
```

TypeScript check:

```bash
corepack pnpm exec tsc --noEmit
```

Note about lint:

The current `package.json` contains a `lint` script using `eslint .`, but the project does not currently include an ESLint dependency or config. TypeScript and production build verification are the reliable checks at the moment.

## Important Files For A Report

Use these files to understand the project:

- `app/page.tsx`: page order and landing layout.
- `components/landing/hero.tsx`: main product pitch.
- `components/landing/investment-case.tsx`: business-plan metrics and revenue model.
- `components/landing/business.tsx`: customer segments and organization offer.
- `components/demo/prediction-demo.tsx`: interactive scoring demo.
- `app/dashboard/page.tsx`: user dashboard and operational trust panels.
- `app/pipeline/page.tsx`: Airflow-style pipeline explanation.
- `lib/scoring.ts`: scoring logic.
- `lib/product.ts`: business, pipeline, risk, and reward data.
- `lib/data.ts`: demo users, trades, leaderboard, challenges, and metrics.

## Suggested Report Structure

Your report can follow this structure:

1. Introduction
   - Present SignalHive Rewards and the problem of unmeasured market predictions.

2. Project Objectives
   - Convert predictions into measurable signals.
   - Build transparent scoring.
   - Reward users based on real performance.
   - Offer SaaS/API services to organizations.

3. Target Market
   - Traders, students, schools, FinTechs, brokers, and finance communities.

4. Functional Description
   - Landing page, prediction demo, dashboard, leaderboard, challenges, and pipeline page.

5. Technical Architecture
   - Next.js frontend.
   - Local scoring API.
   - Airflow-style pipeline.
   - LiveCycleRunner and Execution Engine concept.

6. Scoring Methodology
   - Risk/reward, thesis quality, confidence calibration, market regime, liquidity.

7. Business Model
   - Premium subscriptions, challenges, school licenses, B2B API, performance fees.

8. Pipeline And Data Flow
   - predictions_raw to user_rewards.
   - DAG tasks and external services.

9. Risk Management
   - DAG does not trade.
   - Portfolio snapshots.
   - Anti-duplication.
   - Reward based on closed-trade PnL.

10. Future Improvements
   - Real authentication.
   - Real database.
   - Broker sandbox integration.
   - Admin panel.
   - Real user reward ledger.
   - Mobile app.
   - More advanced AI/NLP scoring.

11. Conclusion
   - SignalHive Rewards is a strong MVP concept that combines trading education, community, gamification, and FinTech infrastructure.

## Future Roadmap

Possible next steps:

- Add authentication and user accounts.
- Replace static demo data with a real database.
- Add a real prediction submission history.
- Add admin challenge management.
- Add a broker paper-trading sandbox.
- Add real event logs and reward ledger.
- Add API documentation for B2B clients.
- Add mobile responsive onboarding.
- Add compliance and risk disclosures.

## Disclaimer

This project is a prototype and educational/business demonstration. It is not financial advice, and it should not be used to place real trades without proper legal, compliance, broker, risk, and security work.
