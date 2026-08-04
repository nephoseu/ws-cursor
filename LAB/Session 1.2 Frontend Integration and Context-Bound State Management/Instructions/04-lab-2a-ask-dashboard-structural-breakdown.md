# Lab 2A: Ask for a Structural Dashboard Breakdown

**Program:** Cursor AI-Powered Engineering Program. Session 1.2: Frontend Integration and Context-Bound State Management
**Duration:** 45 minutes
**Repo:** `project-forecasting-dashboard`

## Objective

Use **Ask mode only** to build a complete structural understanding of what the forecasting dashboard needs, components, state, and UI states grounded in the contract you verified in Lab 1. No code is generated in this lab.

## Before You Start

- [ ] You completed Lab 1 (`src/types/forecast.types.ts` written and verified against the backend).
- [ ] You watched the instructor's demo of this exact sequence.
- [ ] You are in **Ask mode**, not Agent, not Plan.

## Step 1 - Request the Structural Breakdown

In Ask mode, send this prompt exactly as written:

```
Based on src/types/forecast.types.ts and the current contents of src/,
give me a structural breakdown of what's needed to build a forecasts
dashboard: what components, what shared state, and what API calls.
Do not modify any files.
```

Read the answer fully. It should reference `src/types/forecast.types.ts`, note that `src/api/` and `src/components/` don't have forecast-specific code yet, and propose a shape roughly like: an API client function, a data-fetching hook, a container component, a list component, and a card component.

## Step 2 - Ask What UI States Are Missing

Send this follow-up in the same Ask conversation:

```
For a component that fetches a list of forecasts over the network, what
UI states does it need to handle beyond the "happy path" of a successful,
non-empty response? Be specific to this project's contract.
```

A strong answer will name: a loading state (request in flight), an error state (network failure or non-2xx response, referencing the `ApiError` shape), and an empty state (200 response with a zero-length array, which is different from an error).

## Step 3 - Ask About the Filter Behavior

Send this third prompt:

```
The backend supports an optional minConfidence query parameter on
GET /api/forecasts. If the dashboard adds a way to filter by minimum
confidence, where should that filtering happen, client-side on already-
fetched data, or as a new request to the backend? What are the tradeoffs?
```

This should surface the real tradeoff: re-querying the backend keeps the client simple and matches the existing validation server-side, but re-fetches on every filter change; client-side filtering is instant but duplicates the `minConfidence` validation logic that already exists in the backend validator.

## Step 4 - Go Through Structure on Your Own

Covering these points is a good target:

- What state needs to exist and where it should live (a hook vs. scattered `useState` calls in components)
- Which component owns the network request, and which components are purely presentational
- What the three non-happy-path UI states are, and which HTTP status/response shape triggers each one
- Whether filtering should be a new backend request or a client-side operation, and why

## Step 5 - Cross-Check Against the Real Source

Open at least two of the actual files and confirm Cursor's claims against them directly:

- `src/types/forecast.types.ts`
- `src/App.tsx`
- `project-forecasting-api/src/validators/forecast.validator.ts` (backend, read-only reference)

If Cursor's answer describes something that doesn't match these files, that's worth flagging, Ask mode's output is a draft to verify, not ground truth, exactly as in Session 1.1.

## Guardrails

- **Ask mode only** for the entire lab, zero file edits.
- Every prompt should explicitly include "do not modify files."

## Definition of Done

- [ ] You verified at least two specific claims directly against the source files shown above.
- [ ] You have a clear, written answer covering: components needed, where state lives, the three non-happy-path UI states, and the filtering tradeoff.

## Looking Ahead

This afternoon's Lab 2B (Plan mode) turns this structural summary into a file-by-file implementation plan, keep it handy. The three UI states you just identified are exactly what Lab 3 implements, and the filtering tradeoff decision becomes a constraint in that plan.
