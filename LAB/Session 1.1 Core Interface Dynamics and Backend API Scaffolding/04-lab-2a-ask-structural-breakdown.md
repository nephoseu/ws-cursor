# Lab 2A — Ask for a Structural Backend Breakdown

**Program:** Cursor AI-Powered Engineering Program - Session 1.1: Core Interface Dynamics and Backend API Scaffolding
**Duration:** 45 minutes
**Repo:** `project-forecasting-api`

## Objective

Use **Ask mode only** to build and document a complete structural understanding of the Project Forecasting API backend - the same discipline the instructor just demonstrated. No code is generated in this lab; you are reading and understanding only.

## Before You Start

- [ ] You have completed Lab 1 (`.cursorignore` / `.cursorindexingignore` configured).
- [ ] You watched the instructor's demo of this exact sequence.
- [ ] You've seen the Project Forecasting API folder-structure walkthrough (server.ts, routes/, controllers/, validators/, tests/).
- [ ] You are in **Ask mode** - not Agent, not Plan.

## Step 1 - Request the Structural Breakdown

In Ask mode, send this prompt exactly as written:

```
Give me a structural breakdown of this backend: entry point, routes,
controllers, validation, and tests. Do not modify any files.
```

Read the answer fully before moving on. It should walk through `src/server.ts`, `src/routes/forecast.routes.ts`, `src/controllers/forecast.controller.ts`, `src/validators/forecast.validator.ts`, and `tests/forecast.test.ts`.

## Step 2 - Ask What's Missing

Send this follow-up in the same Ask conversation:

```
Compared to a typical Express + TypeScript API of this shape, what's
missing or incomplete here?
```

A strong answer will notice that there is a list endpoint (`GET /api/forecasts`) but no single-resource endpoint (`GET /api/forecasts/:id`), no route, no controller function, and no `:id` validation anywhere in the codebase.

## Step 3 - Ask About Validation Behavior

Send this third prompt:

```
What happens today if an invalid request body is sent to each existing
route? Where, if anywhere, is that validated?
```

This should surface that `validateListQuery` only checks the optional `minConfidence` query parameter on the list route, there's no body validation because the list route doesn't take a body, and there's no `:id` route at all yet to validate.

## Step 4 - Go through structure on your own

Covering these points is a good target:

- What `src/server.ts` sets up (Express app, `/health` check, mounts forecast routes)
- What the one existing route does (`GET /api/forecasts`, with optional `minConfidence` filtering)
- Where validation currently lives, and what it covers
- Where the data comes from (an in-memory array, not a database)
- What's missing (`GET /api/forecasts/:id`) and which files would need to change to add it

## Step 5 - Cross-Check Against the Real Source

Open at least two of the actual files and confirm Cursor's claims against them directly. Use the reference below to check your own cross-referencing. Don't just take this table's word for it, open the real files in your editor too.

- `src/routes/forecast.routes.ts`

- `src/controllers/forecast.controller.ts`

- `src/validators/forecast.validator.ts`

If Cursor's answer describes something that doesn't match these three files, that's worth flagging, Ask mode's output is a draft to verify, not ground truth.

## Guardrails

- **Ask mode only** for the entire lab - zero file edits.
- Every prompt should explicitly include "do not modify files."

## Definition of Done

- [ ] You verified at least two specific claims directly against the source files shown above.
- [ ] You know, concretely, what's missing (`GET /api/forecasts/:id`) before Lab 2B asks you to plan adding it.

## Looking Ahead

This afternoon's Lab 2B (Plan mode) uses this structural summary as its starting point - keep it handy. The gap you just found - the missing `GET /api/forecasts/:id` endpoint - is exactly what Lab 2B plans and Lab 3 implements.
