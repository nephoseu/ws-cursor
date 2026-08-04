# Lab 4: Test-Driven Repair Loop

**Program:** Cursor AI-Powered Engineering Program — Session 1.1: Core Interface Dynamics and Backend API Scaffolding
**Duration:** 60 minutes
**Repo:** `project-forecasting-api`

## Objective

Fix a failing test in your own Lab 3 implementation using **exact terminal output**, **scoped fixes**, and **immediate re-runs** never a vague "fix everything" request.

## Before You Start

- [ ] You have completed Lab 3 (your `GET /api/forecasts/:id` implementation, all 9 tests passing).
- [ ] You watched the instructor's live debugging demo immediately before this lab.

## If Your Lab 3 Suite Is Already Green

Seed this exact, verified defect so you have something real to repair. In `src/validators/forecast.validator.ts`, find this line inside `validateIdParam`:

```ts
if (!/^[1-9]\d*$/.test(id)) {
```

Change it to:

```ts
if (!/^[1-9]\d+$/.test(id)) {
```

That's the only change: `\d*` (zero or more digits after the first) becomes `\d+` (one or more digits after the first). This silently requires every id to be **two digits or longer**, which wrongly rejects every real id in the sample data (`'1'` through `'8'`, all single digits).

Run the suite once to confirm it now fails before continuing:

```bash
npm test
```

## Step 1 - Run the Suite and Capture the Exact Output

```bash
npm test
```

With the seeded defect above, you should see exactly this failure (this was captured from a real run — yours should match):

```
FAIL tests/forecast.test.ts
  GET /api/forecasts/:id
    ✕ returns 200 and the matching forecast for a valid, existing id (7 ms)
    ✓ returns 404 for a well-formed but non-existent id (5 ms)
    ✓ returns 400 for an invalid id format (11 ms)

  ● GET /api/forecasts/:id › returns 200 and the matching forecast for a valid, existing id

    expect(received).toBe(expected) // Object.is equality

    Expected: 200
    Received: 400

      56 |   it('returns 200 and the matching forecast for a valid, existing id', async () => {
      57 |     const res = await request(app).get('/api/forecasts/1');
    > 58 |     expect(res.status).toBe(200);
         |                        ^
      59 |     expect(res.body.id).toBe('1');
      60 |     expect(res.body.projectName).toBe('Project Atlas');
      61 |   });

Tests:       1 failed, 8 passed, 9 total
```

Copy this exact output, the real one from your own terminal, not the block above,verbatim. That's what goes in the next step.

## Step 2 - Ask for Root Cause First

Switch to **Debug mode** (or Agent, if your instructor's demo used Agent for this step) and send:

```
This test is failing with the output below. Find the root cause before proposing anything.

<paste the exact console output from Step 1 here>
```

A correct root-cause answer will point specifically at the regex in `validateIdParam`, and explain that `\d+` requires at least one digit *after* the first, so single-character ids like `"1"` no longer match, not just "the validator is rejecting the request."

## Step 3 - Request a Scoped Fix

Once the root cause is confirmed, send:

```
Propose a fix limited to src/validators/forecast.validator.ts. Don't touch any other files.
```

The correct fix reverts the regex back to:

```ts
if (!/^[1-9]\d*$/.test(id)) {
```

Review the diff, confirm it touches only `src/validators/forecast.validator.ts`, and only that one line.

## Step 4 - Apply and Re-Run

```bash
npm test
```

You should be back to all 9 tests passing:

```
Test Suites: 1 passed, 1 total
Tests:       9 passed, 9 total
```

If it's still red, paste the **new** failure output and repeat from Step 2, don't guess at a second fix without new evidence.

## Guardrails

- **Never say "fix everything"** - point at one specific failing test.
- **Paste the exact failure text** - verbatim, never paraphrased.
- **Always ask for root cause before a fix**, exactly as demonstrated.
- **If still red, paste the new failure and repeat** - don't guess.

## Troubleshooting

| Symptom | Likely Cause | Fix |
|---|---|---|
| All 9 tests still pass after seeding the defect | The regex edit didn't save, or you edited the wrong file | Confirm `src/validators/forecast.validator.ts` contains `\d+` (not `\d*`) in `validateIdParam`, then re-run `npm test` |
| The proposed fix touches the controller or route file too | The fix request wasn't scoped narrowly enough | Reject it and re-send Step 3's prompt, naming the exact file |
| A different test fails than the one shown above | You may have a different Lab 3 implementation than the reference | That's fine, use your own exact output in Step 2 rather than the example shown here |

## Definition of Done

- [ ] You identified (or seeded) one failing test and captured its exact output.
- [ ] Cursor's root-cause explanation preceded any proposed fix, and correctly named the regex change.
- [ ] The fix was scoped to `src/validators/forecast.validator.ts` only.
- [ ] `npm test` shows all 9 tests passing again, and you can explain why the original failure happened.

## Looking Ahead

This is the last lab of Session 1.1. The diff-review discipline you practiced here carries directly into Session 1.2 (Frontend Integration), which builds a frontend against this same backend.
