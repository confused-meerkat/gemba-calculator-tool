# Multi-Customer Operations Leakage Calculator

A production-ready Next.js campaign calculator for Gemba Concepts. Diagnostic tool for industrial manufacturing teams managing multiple customers across fragmented order and communication workflows.

## Stack

- Next.js 14 (App Router)
- React 18
- TypeScript (strict)
- Poppins via `next/font`
- CSS Modules — no CSS framework, no UI library

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

### Type check

```bash
npm run typecheck
```

## Project structure

```
app/
  layout.tsx              # Root layout + Poppins + metadata
  page.tsx                # Landing page (Hero + Calculator)
  page.module.css
  globals.css             # Design tokens, base styles, print styles
  api/lead/route.ts       # Lead capture endpoint (forwardable to webhook)

components/
  Hero.tsx                # Above-the-fold hero
  SiteHeader.tsx / SiteFooter.tsx
  calculator/
    Calculator.tsx        # State machine: step1 → step2 → calculating → results
    ProgressIndicator.tsx
    NumberField.tsx       # Reusable input with steppers
    StepOne.tsx / StepTwo.tsx
    Results.tsx           # Result page container
    LeakageScore.tsx      # Score + horizontal band scale
    LeakageBreakdown.tsx  # Three-metric breakdown
    WorkflowComparison.tsx # Today vs shared-visibility diagram
    LeadCapture.tsx       # Post-result contact form
    FinalCTA.tsx          # Gemba workflow-mapping CTA

lib/
  calculator/
    types.ts              # Input & result shapes
    constants.ts          # ALL assumptions live here — edit centrally
    calculate.ts          # Pure calculation + scoring
  analytics.ts            # PII-safe event tracking (GTM + GA4)
```

## Calculation model

All assumptions live in `lib/calculator/constants.ts`. Edit there rather than inside components.

**Hours per month**

- Coordination = `orders × updatesPerOrder × minutesPerUpdate / 60`
- Duplicate entry = `orders × duplicateEntries × 3min / 60`
- Follow-ups = `(changes × 15min + dispatchFollowUps × 6min) / 60`
- People-days = `totalHours / 8`

**Leakage score (0–100)** — weighted sum of five capped factors:

| Factor | Max |
| --- | --- |
| Channel fragmentation (channels above baseline of 2) | 25 |
| Duplicate entry burden | 20 |
| Coordination intensity per order | 20 |
| Change & follow-up ratio | 20 |
| Delayed dispatch ratio | 15 |

**Classifications**

- 0–25 Controlled
- 26–50 Fragmented
- 51–75 Reactive
- 76–100 High-risk

## Analytics

Events pushed to `window.dataLayer` (GTM) and `gtag` (GA4) when available:

- `calculator_started`
- `step_one_completed`
- `calculator_completed`
- `report_requested`
- `report_submitted`
- `workflow_cta_clicked`

No PII (name, email, phone, company) is ever sent through analytics. UTM parameters are captured on first load and forwarded with every event.

## Lead capture

`POST /api/lead` accepts `{ name, email, phone, company, result }`.

Wire it into your CRM or email tool by setting environment variables:

```
LEAD_WEBHOOK_URL=https://hooks.zapier.com/hooks/catch/...
LEAD_WEBHOOK_TOKEN=optional-bearer-token
```

The endpoint validates input and forwards to the webhook. Failures are logged server-side only — the user always sees a clean confirmation.

## CTA destination

The final "Map my current workflow" CTA points to `https://gembaconcepts.com/contact` by default. Override with:

```
NEXT_PUBLIC_WORKFLOW_CTA_URL=https://gembaconcepts.com/your-landing-page
```

## Print / PDF

The result page has print styles built in. Users can hit "Print or save PDF" from the results and get a clean single-page report with score, classification, people-days, three hour blocks, and Gemba branding. Buttons and forms are hidden.

## Accessibility

- Semantic HTML with proper labels on every input
- Focus-visible outlines throughout
- ARIA on progress bar and score visualization
- Keyboard-navigable (Enter progresses through steps)
- `prefers-reduced-motion` respected

## Deployment

Any Node hosting platform works (Vercel is easiest). No database required unless you add one to the lead route.
