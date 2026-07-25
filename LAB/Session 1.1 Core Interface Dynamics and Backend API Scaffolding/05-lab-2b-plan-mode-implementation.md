# Lab 2B: Plan Mode Before Implementation

**Program:** Cursor AI-Powered Engineering Program - Session 1.1: Core Interface Dynamics and Backend API Scaffolding
**Duration:** 45 minutes
**Repo:** `project-forecasting-api`

## Objective

Use **Plan mode** to produce a file-by-file implementation plan for one new endpoint, and practice narrowing a plan before approving it. **You will not execute anything in this lab.** Lab 3 tomorrow executes this same plan.

## Before You Start

- [ ] You have completed Lab 2A and have written structural summary of the backend.
- [ ] You understand the difference between Plan mode (propose, then approve) and Agent mode (execute).
- [ ] You are in **Plan mode**, not Agent, not Ask.

## Target for This Lab and Lab 3

**New endpoint:** `GET /api/forecasts/:id` - returns a single forecast entry by id, or a 404 with a clear error if it doesn't exist.

## Step 1 - Request the Plan

Send this prompt exactly as written:

```
Plan adding a GET /api/forecasts/:id endpoint. Limit the plan to these
files only: src/server.ts, src/routes/forecast.routes.ts,
src/controllers/forecast.controller.ts,
src/validators/forecast.validator.ts, and tests/forecast.test.ts.
Do not add new dependencies. Do not execute yet, but propose the plan first.
```

## Step 2 - Read the Plan Carefully, File by File

Go through the proposal one file at a time. Use the table below as your own answer key for what a well-scoped plan should look like.Compare it against what Cursor actually proposed.

| File | What a well-scoped plan should say |
|---|---|
| `src/server.ts` | Little or no change, the router is already mounted; at most a one-line confirmation that no change is needed here |
| `src/routes/forecast.routes.ts` | Add one new route: `GET /:id`, wired to a new controller function and a new validator middleware |
| `src/controllers/forecast.controller.ts` | Add one new exported function (e.g. `getForecastById`) that looks up a forecast by id and returns 404 if not found |
| `src/validators/forecast.validator.ts` | Add one new exported middleware (e.g. `validateIdParam`) that checks the `:id` param is well-formed, following the existing style in the file |
| `tests/forecast.test.ts` | Add a new `describe` block covering: a valid existing id, a well-formed but non-existent id (404), and an invalid id format (400) |

## Step 3 - Identify and Remove Invented Scope

Compare the real plan against the table above. Flag anything that:

- Touches a file outside the five named above
- Adds a dependency
- Renames or refactors something you didn't ask about
- Adds fake/sample data anywhere

If you find any of these, ask Cursor to drop them and re-propose a narrowed plan before continuing.

## Step 4 - Approve the Narrowed Plan Only

Once the plan matches the shape in Step 2's table (or you've successfully narrowed it to match), approve it, **but do not let it execute in this lab.** Execution happens tomorrow in Lab 3.

## Optional Stretch: See a Plan Invent Scope on Purpose

If your first plan came back clean, try deliberately over-asking to see what invented scope looks like, then practice narrowing it:

```
Also refactor the whole controller file while you're at it.
```

Notice what the plan does with that instruction, then explicitly ask it to drop anything beyond the original endpoint before re-approving.

## Guardrails

- **Do not let the plan execute** in this lab - review and narrow only.
- The plan must **not introduce new dependencies**.
- The plan must **not include any fake or sample production data**.

## Definition of Done

- [ ] You have an approved, narrowed, file-by-file plan limited to the five named files.
- [ ] Your plan matches the shape described in the Step 2 table (or you narrowed it until it did).
- [ ] You identified and removed at least one instance of invented or over-broad scope (from the plan itself or the optional stretch step).
- [ ] Nothing has executed yet - keep this plan for Lab 3 tomorrow.

## Looking Ahead

Tomorrow's Lab 3 (Scoped Endpoint Generation) executes this exact plan using Agent mode, one small step at a time, and gives you the exact code for each file. Keep your approved plan accessible (in your chat history or notes) overnight.
