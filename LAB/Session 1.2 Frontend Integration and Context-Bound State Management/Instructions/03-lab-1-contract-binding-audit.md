# Lab 1: Contract-Binding Audit & Shared Types

**Program:** Cursor AI-Powered Engineering Program. Session 1.2: Frontend Integration and Context-Bound State Management
**Duration:** 60 minutes
**Repos:** `project-forecasting-dashboard` (frontend, this lab's workspace) and `project-forecasting-api` (backend, from Session 1.1, read-only reference)

---

## Objective

Before generating a single component, confirm using **Ask mode only**, across both repos exactly what the backend actually returns, then hand-write the frontend's `Forecast` type from that evidence, not from memory or assumption.

By the end of this lab you will have:
1. A written contract summary of the backend's real response shapes, endpoints, and error format.
2. A `src/types/forecast.types.ts` file, written by hand, that matches the backend exactly.
3. A short verification exchange with Ask mode confirming the two repos agree.

## Before You Start

- [ ] You completed Exercise 1 and Exercise 2.
- [ ] Your Session 1.1 backend (`project-forecasting-api`) is available locally, you'll open it as a **second** Cursor window/workspace for reference, alongside the dashboard.
- [ ] You watched the instructor's demo of this exact sequence.

---

## Background: Why This Lab Exists

The most common frontend failure mode when working with an AI assistant is **invented scope at the data layer**. Agent confidently generating a `status` field, an `updatedAt` field, or a nested `metadata` object that the backend has never returned. Once that invented shape gets baked into a type file, every component built on top of it inherits the same invented assumption.

This lab prevents that by treating the backend's actual code, not a remembered spec, not a guess, as the only source of truth for the frontend's types.

---

## Step 1 - Open the Backend as a Reference Workspace

Open `project-forecasting-api` in a **separate** Cursor window. Switch to **Ask mode** there and ask:

```
List every field returned in the JSON response body for GET /api/forecasts
and GET /api/forecasts/:id, with each field's exact type. Also show the
exact shape of an error response. Do not modify any files.
```

Cross-check the answer directly against `src/types/forecast.types.ts`, `src/controllers/forecast.controller.ts`, and `src/data/forecasts.ts` in the backend repo. Confirm every field name and type Cursor lists actually appears in those files.

## Step 2 - Ask About Edge Cases

Still in the backend workspace, Ask mode, ask a follow-up:

```
What does the response look like for GET /api/forecasts/:id when the id
doesn't exist, and when the id is malformed? What HTTP status codes are
used?
```

Check the three cases: valid id (200 + forecast), well-formed but missing id (404 + `{ error }`), malformed id (400 + `{ error }`).

## Step 3 - Switch to the Frontend Workspace

Switch back to your `project-forecasting-dashboard` Cursor window. Switch to **Ask mode** and ask:

```
Look at src/App.tsx and the rest of src/. What frontend types or API
functions currently exist for talking to the forecasts backend? Do not
modify any files.
```

Confirm Cursor correctly reports that `src/types/` and `src/api/` don't have a `Forecast` type or a forecasts API client yet, this gap is what you fill next.

## Step 4 - Write the Type File by Hand

Create `src/types/forecast.types.ts` and type the following **by hand**, do not delegate this file to Agent. A type file that defines what the AI is allowed to assume about your data shouldn't itself be an assumption the AI generated.

```ts
export interface Forecast {
  id: string;
  projectName: string;
  period: string;
  confidence: number;
  createdAt: string;
}

export interface ApiError {
  error: string;
}
```

Save the file.

## Step 5 - Verify the Match With Ask Mode

Still in the frontend workspace, Ask mode:

```
Compare src/types/forecast.types.ts against the field list and error
shape I found in the backend (paste your Step 1/2 notes below). Flag any
mismatch, missing field, or extra field. Do not modify any files.
```

Paste your written notes from Steps 1-2 into the same message. A correct answer confirms the two match exactly, with no invented or missing fields.

## Guardrails

- **Write `forecast.types.ts` by hand**, do not ask Agent to generate it. A contract file should reflect what you verified, not what an AI assumed.
- **Ask mode only** for every step in this lab, zero file edits except the one hand-typed file in Step 4.
- Every backend-facing prompt should explicitly include "do not modify files", you're reading a repo you'll reference all day, not editing it.

## Definition of Done

- [ ] You have a written summary of the backend's real response shapes and error format (Steps 1-2).
- [ ] `src/types/forecast.types.ts` exists, hand-typed, matching the backend exactly.
- [ ] Ask mode's Step 5 comparison confirms no mismatch.
- [ ] No backend files were modified at any point.

## Troubleshooting

| Symptom | Likely Cause | Fix |
|---|---|---|
| Ask mode's field list doesn't match what you see in `forecast.controller.ts` | The prompt didn't reference specific backend files | Re-ask, naming `src/controllers/forecast.controller.ts` and `src/types/forecast.types.ts` explicitly |
| You're not sure whether `confidence` is a number or a string | The backend never states this in one place | Open `src/data/forecasts.ts` yourself and check a real sample row directly, don't guess |
| Ask flags a mismatch you didn't expect | Good — that's the point of Step 5 | Fix `forecast.types.ts` by hand again, don't let Agent "just fix it" |

## Looking Ahead

This hand-written type file is what every component in Lab 2B's plan and Lab 3's implementation will reference. If it's wrong, every generated component inherits the mistake, that's exactly why it isn't generated code.
