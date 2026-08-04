# Lab 3: Scoped Endpoint Generation

**Program:** Cursor AI-Powered Engineering Program. Session 1.1: Core Interface Dynamics and Backend API Scaffolding
**Duration:** 75 minutes (the longest lab in Session 1.1, work at your own pace, the point is discipline, not speed)
**Repo:** `project-forecasting-api`

## Objective

Implement your Lab 2B endpoint using **Agent mode**, one small, scoped request at a time mirroring the instructor's live demo exactly. This is the first lab where code is actually generated.

Every code snippet below has been written and test-verified in advance, so you know exactly what a correct result looks like, use it to check what Agent produces, not to skip typing the prompts yourself.

## Before You Start

- [ ] Re-open your approved Lab 2B plan (`GET /api/forecasts/:id`) as your reference.
- [ ] Switch to **Agent mode**.
- [ ] You watched the instructor's live demo (Ask → Plan → Agent → test → review) immediately before this lab.

## Step 1 - Route Wiring Only

Send this prompt:

```
In src/routes/forecast.routes.ts, add a GET /:id route that calls a
getForecastById controller method. Don't implement the controller yet.
```

Review the diff. It should touch only `src/routes/forecast.routes.ts` and result in something equivalent to:

```ts
import { Router } from 'express';
import { listForecasts, getForecastById } from '../controllers/forecast.controller';
import { validateListQuery, validateIdParam } from '../validators/forecast.validator';

const router = Router();

// GET /api/forecasts — list all forecasts, optionally filtered by ?minConfidence=
router.get('/', validateListQuery, listForecasts);

// GET /api/forecasts/:id — return a single forecast by id
router.get('/:id', validateIdParam, getForecastById);

export default router;
```

Note this references `getForecastById` and `validateIdParam`, which don't exist yet, that's expected and fixed in the next two steps. Accept this diff only if it's scoped to this one file.

## Step 2 - Controller Logic

Send this prompt as its own message:

```
In src/controllers/forecast.controller.ts, implement getForecastById.
Look up the forecast by id from the existing data source used elsewhere
in this file, and return 404 with a clear error message if it isn't found.
```

Review the diff. The full file should now look like this:

```ts
import { Request, Response } from 'express';
import { forecasts } from '../data/forecasts';

export function listForecasts(req: Request, res: Response): void {
  const { minConfidence } = req.query;

  let result = forecasts;

  if (minConfidence !== undefined) {
    const min = Number(minConfidence);
    result = forecasts.filter((forecast) => forecast.confidence >= min);
  }

  res.status(200).json(result);
}

/**
 * GET /api/forecasts/:id
 * Returns a single forecast by id, or 404 if it doesn't exist.
 */
export function getForecastById(req: Request, res: Response): void {
  const { id } = req.params;

  const forecast = forecasts.find((f) => f.id === id);

  if (!forecast) {
    res.status(404).json({ error: `Forecast with id ${id} not found.` });
    return;
  }

  res.status(200).json(forecast);
}
```

Accept this diff only if `listForecasts` is unchanged and the only addition is `getForecastById`.

## Step 3 - Input Validation

Send this prompt as its own message:

```
In src/validators/forecast.validator.ts, add validation for the :id
route param used by getForecastById, following the same validation
style already used in this file.
```

Review the diff. The full file should now look like this:

```ts
import { Request, Response, NextFunction } from 'express';

export function validateListQuery(req: Request, res: Response, next: NextFunction): void {
  const { minConfidence } = req.query;

  if (minConfidence === undefined) {
    next();
    return;
  }

  const min = Number(minConfidence);

  if (Number.isNaN(min) || min < 0 || min > 1) {
    res.status(400).json({
      error: 'minConfidence must be a number between 0 and 1.',
    });
    return;
  }

  next();
}

/**
 * Validates the :id route param for GET /api/forecasts/:id.
 * Follows the same style as validateListQuery above: check, respond with
 * a clear 400 on failure, otherwise call next().
 */
export function validateIdParam(req: Request, res: Response, next: NextFunction): void {
  const { id } = req.params;

  if (!/^[1-9]\d*$/.test(id)) {
    res.status(400).json({
      error: 'id must be a positive integer.',
    });
    return;
  }

  next();
}
```

The sample data uses ids `'1'` through `'8'`, so this pattern (one non-zero digit, optionally followed by more digits) correctly accepts every real id and rejects things like `abc` or `-1`.

## Step 4 - Tests

Send this prompt as its own message:

```
In tests/forecast.test.ts, add tests for GET /api/forecasts/:id covering:
a valid id, a non-existent id (expect 404), and an invalid id format.
```

Review the diff. You're looking for a new block added to the file, equivalent to:

```ts
describe('GET /api/forecasts/:id', () => {
  it('returns 200 and the matching forecast for a valid, existing id', async () => {
    const res = await request(app).get('/api/forecasts/1');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe('1');
    expect(res.body.projectName).toBe('Project Atlas');
  });

  it('returns 404 for a well-formed but non-existent id', async () => {
    const res = await request(app).get('/api/forecasts/999');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  it('returns 400 for an invalid id format', async () => {
    const res = await request(app).get('/api/forecasts/abc');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
```

## Step 5 - Run the Suite and Review Everything Together

```bash
npm test
```

With all four pieces correctly in place, you should see all 9 tests pass:

```
PASS tests/forecast.test.ts
  GET /health
    ✓ returns 200 and an ok status
  GET /api/forecasts
    ✓ returns 200 and a non-empty list of forecasts
    ✓ returns forecasts shaped like the Forecast type
    ✓ filters by minConfidence when provided
    ✓ rejects a non-numeric minConfidence
    ✓ rejects a minConfidence outside the 0–1 range
  GET /api/forecasts/:id
    ✓ returns 200 and the matching forecast for a valid, existing id
    ✓ returns 404 for a well-formed but non-existent id
    ✓ returns 400 for an invalid id format

Test Suites: 1 passed, 1 total
Tests:       9 passed, 9 total
```

Now review the complete diff across all four files as a whole, as if you were approving a pull request. Confirm every changed line traces back to one of your four requests.

## Guardrails

- **One file / one concern per request**, never bundle two steps into one message.
- **No fake or sample production data** in any file, including tests.
- **No new dependencies** beyond what's already in `package.json`.
- **Read every diff before accepting**, never use "Accept All."

## Troubleshooting

| Symptom | Likely Cause | Fix |
|---|---|---|
| Step 1's diff also adds controller/validator code | The request wasn't scoped narrowly enough | Reject it, and re-send Step 1's prompt again, emphasizing "route only" |
| `npm test` fails after Step 4 with a TypeScript error about missing exports | Steps 2 or 3 weren't accepted, or were partially reverted | Re-check `forecast.controller.ts` and `forecast.validator.ts` against the reference code above |
| The `:id` route never matches | The route was added **before** the list route (`/`) in the file, or with the wrong path | Confirm `router.get('/:id', ...)` comes after `router.get('/', ...)` and uses exactly `/:id` |
| A valid id like `1` returns 400 | The regex is stricter than `/^[1-9]\d*$/` (e.g. requires 2+ digits) | Compare against the exact regex in Step 3, this exact bug is explored on purpose in Lab 4 |

## Definition of Done

- [ ] `GET /api/forecasts/:id` is implemented across route, controller, validator, and test files, matching the reference code above.
- [ ] Each of the four pieces was requested, reviewed, and accepted **separately**.
- [ ] `npm test` shows all 9 tests passing.
- [ ] You reviewed the combined diff across all four files as a whole.

## Looking Ahead

If your test suite is already green after this lab, no problem, Lab 4 this afternoon will have you seed one small deliberate defect (a close relative of the regex above) so you still get to practice the repair loop.
