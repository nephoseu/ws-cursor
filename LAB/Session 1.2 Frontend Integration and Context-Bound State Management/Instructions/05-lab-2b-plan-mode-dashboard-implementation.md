# Lab 2B: Plan Mode Before Dashboard Implementation

**Program:** Cursor AI-Powered Engineering Program. Session 1.2: Frontend Integration and Context-Bound State Management
**Duration:** 45 minutes
**Repo:** `project-forecasting-dashboard`

## Objective

Use **Plan mode** to produce a file-by-file implementation plan for the forecasts dashboard, and practice narrowing a plan before approving it. **You will not execute anything in this lab.** Lab 3, tomorrow morning, executes this same plan.

## Before You Start

- [ ] You completed Lab 2A and have a written structural summary of the dashboard's needs.
- [ ] You understand the difference between Plan mode (propose, then approve) and Agent mode (execute).
- [ ] You are in **Plan mode**, not Agent, not Ask.

## Target for This Lab and Lab 3

**New feature:** A forecasts dashboard that fetches `GET /api/forecasts`, renders each forecast as a card (project name, period, confidence, formatted date), and correctly shows loading, error, and empty states, built entirely against the contract from Lab 1.

## Step 1 - Request the Plan

Send this prompt exactly as written:

```
Plan building a forecasts dashboard. Limit the plan to these files only:
src/api/forecastApi.ts, src/hooks/useForecasts.ts,
src/components/ForecastDashboard.tsx, src/components/ForecastList.tsx,
src/components/ForecastCard.tsx, and tests/ForecastDashboard.test.tsx.
Use the existing src/types/forecast.types.ts and src/utils/formatDate.ts
as-is, do not modify them. Do not add new dependencies. Do not execute
yet, but propose the plan first.
```

## Step 2 - Read the Plan Carefully, File by File

Go through the proposal one file at a time. Use the table below as your own answer key for what a well-scoped plan should look like. Compare it against what Cursor actually proposed.

| File | What a well-scoped plan should say |
|---|---|
| `src/api/forecastApi.ts` | One function to fetch the list (with optional `minConfidence`), using the `Forecast` type from Lab 1 - no invented endpoints or params |
| `src/hooks/useForecasts.ts` | A hook that owns the fetch, exposes something like `status` (`loading`/`success`/`error`), the forecast list, and an error message |
| `src/components/ForecastDashboard.tsx` | The container component - calls the hook, renders loading/error/empty states, otherwise renders `ForecastList` |
| `src/components/ForecastList.tsx` | Purely presentational - maps forecasts to `ForecastCard`, no fetching logic of its own |
| `src/components/ForecastCard.tsx` | Purely presentational - renders one forecast's fields, using `formatDate` from `src/utils/` unchanged |
| `tests/ForecastDashboard.test.tsx` | Adds tests for the loading, error, and populated states, doesn't touch the two existing starter tests |

## Step 3 - Identify and Remove Invented Scope

Compare the real plan against the table above. Flag anything that:

- Touches a file outside the six named above
- Adds a dependency (a UI library, a data-fetching library, a state-management library) beyond what's already in `package.json`
- Modifies `forecast.types.ts` or `formatDate.ts`, which should be used as-is
- Adds fake/sample data anywhere, or hardcodes example forecasts instead of calling the API
- Implements the `minConfidence` filter as a new UI control (out of scope for this plan, that's a stretch item, not core)

If you find any of these, ask Cursor to drop them and re-propose a narrowed plan before continuing.

## Step 4 - Approve the Narrowed Plan Only

Once the plan matches the shape in Step 2's table (or you've successfully narrowed it to match), approve it, **but do not let it execute in this lab.** Execution happens in Lab 3.

## Optional Stretch: See a Plan Invent Scope on Purpose

If your first plan came back clean, try deliberately over-asking to see what invented scope looks like, then practice narrowing it:

```
Also add a minConfidence filter input and a small charting library to
visualize confidence trends while you're at it.
```

Notice what the plan does with that instruction (a new dependency and an out-of-scope feature), then explicitly ask it to drop anything beyond the six named files before re-approving.

## Guardrails

- **Do not let the plan execute** in this lab, review and narrow only.
- The plan must **not introduce new dependencies**.
- The plan must **not modify** `forecast.types.ts` or `formatDate.ts`.
- The plan must **not include any fake or sample production data**.

## Definition of Done

- [ ] You have an approved, narrowed, file-by-file plan limited to the six named files.
- [ ] Your plan matches the shape described in the Step 2 table (or you narrowed it until it did).
- [ ] You identified and removed at least one instance of invented or over-broad scope (from the plan itself or the optional stretch step).
- [ ] Nothing has executed yet, keep this plan for Lab 3.

## Looking Ahead

Lab 3 (Scoped Dashboard Generation) executes this exact plan using Agent mode, one small step at a time. Keep your approved plan accessible in your chat history or notes.
