# Lab 3: Scoped Dashboard Generation

**Program:** Cursor AI-Powered Engineering Program. Session 1.2: Frontend Integration and Context-Bound State Management
**Duration:** 75 minutes
**Repo:** `project-forecasting-dashboard`

## Objective

Implement your Lab 2B plan using **Agent mode**, one small, scoped request at a time, mirroring the instructor's live demo exactly. This is the flagship hands-on exercise of Session 1.2: building a real dashboard against a real backend contract, in small reviewable steps.

Every code snippet below has been written and test-verified in advance, so you know exactly what a correct result looks like. Use it to check what Agent produces, not to skip typing the prompts yourself.

## Before You Start

- [ ] Re-open your approved Lab 2B plan as your reference.
- [ ] Confirm `src/types/forecast.types.ts` exists and matches Lab 1.
- [ ] Confirm your Session 1.1 backend is running on `http://localhost:3000`.
- [ ] Switch to **Agent mode**.
- [ ] You watched the instructor's live demo (Ask → Plan → Agent → test → review) immediately before this lab.

## Step 1 - API Client Only

Send this prompt:

```
In src/api/forecastApi.ts, add a fetchForecasts function that calls
GET /api/forecasts (a relative path, vite.config.ts already proxies
/api to the backend), optionally passing a minConfidence query
parameter, and returns Forecast[] from src/types/forecast.types.ts.
Throw a clear error if the response isn't ok. Don't build any
components yet.
```

> **Why a relative path, not `http://localhost:3000/...`?** The dashboard
> (`localhost:5173`) and the backend (`localhost:3000`) are different
> origins. A hardcoded absolute URL would hit a CORS error in the browser,
> since the backend doesn't send CORS headers. `vite.config.ts`'s dev-server
> proxy forwards any relative `/api/...` request to the real backend
> instead, so the browser only ever sees a same-origin request. Always use
> the relative path in frontend code, never hardcode the backend's host
> and port.

Review the diff. It should touch only `src/api/forecastApi.ts` and result in something equivalent to:

```ts
import { Forecast } from '../types/forecast.types';

const BASE_URL = '/api/forecasts';

export async function fetchForecasts(minConfidence?: number): Promise<Forecast[]> {
  const url =
    minConfidence !== undefined
      ? `${BASE_URL}?minConfidence=${minConfidence}`
      : BASE_URL;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Failed to load forecasts (status ${res.status}).`);
  }

  return res.json();
}
```

Accept this diff only if it's scoped to this one file and imports the existing `Forecast` type rather than redefining it.

## Step 2 - The Data-Fetching Hook

Send this prompt as its own message:

```
In src/hooks/useForecasts.ts, add a useForecasts hook that calls
fetchForecasts from src/api/forecastApi.ts and exposes a status
('loading' | 'success' | 'error'), the forecasts array, and an error
message. Re-fetch whenever minConfidence changes. Guard against setting
state after the component unmounts.
```

Review the diff. The full file should now look like this:

```ts
import { useEffect, useState } from 'react';
import { Forecast } from '../types/forecast.types';
import { fetchForecasts } from '../api/forecastApi';

type Status = 'loading' | 'success' | 'error';

export function useForecasts(minConfidence?: number) {
  const [status, setStatus] = useState<Status>('loading');
  const [forecasts, setForecasts] = useState<Forecast[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');

    fetchForecasts(minConfidence)
      .then((data) => {
        if (cancelled) return;
        setForecasts(data);
        setStatus('success');
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message);
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [minConfidence]);

  return { status, forecasts, error };
}
```

Accept this diff only if `fetchForecasts` is called (not reimplemented) and cleanup (`cancelled`) is present.

## Step 3 - Presentational Components

Send this prompt as its own message:

```
Add two presentational components: src/components/ForecastCard.tsx,
which renders one Forecast's projectName, period, confidence (as a
percentage), and createdAt (formatted with formatDate from
src/utils/formatDate.ts); and src/components/ForecastList.tsx, which
maps an array of forecasts to ForecastCard. The starter already
includes src/styles/dashboard.css with .forecast-card and
.forecast-grid rules, import it and use those class names rather than
inventing new styles. Neither component should fetch data itself.
```

Review the diff. You're looking for two new files equivalent to:

```tsx
// src/components/ForecastCard.tsx
import { Forecast } from '../types/forecast.types';
import { formatDate } from '../utils/formatDate';
import '../styles/dashboard.css';

interface ForecastCardProps {
  forecast: Forecast;
}

export function ForecastCard({ forecast }: ForecastCardProps) {
  return (
    <div className="forecast-card">
      <h3>{forecast.projectName}</h3>
      <p>{forecast.period}</p>
      <p>{Math.round(forecast.confidence * 100)}% confidence</p>
      <p>{formatDate(forecast.createdAt)}</p>
    </div>
  );
}
```

```tsx
// src/components/ForecastList.tsx
import { Forecast } from '../types/forecast.types';
import { ForecastCard } from './ForecastCard';

interface ForecastListProps {
  forecasts: Forecast[];
}

export function ForecastList({ forecasts }: ForecastListProps) {
  return (
    <div className="forecast-grid">
      {forecasts.map((forecast) => (
        <ForecastCard key={forecast.id} forecast={forecast} />
      ))}
    </div>
  );
}
```

Accept this diff only if `formatDate` is imported (not reimplemented), the existing `src/styles/dashboard.css` is imported (not a new stylesheet), and neither component calls `fetchForecasts` or `useForecasts` directly.

## Step 4 - The Container Component and Its States

Send this prompt as its own message:

```
In src/components/ForecastDashboard.tsx, use useForecasts to render the
dashboard: show a loading message while status is 'loading', an error
message using the hook's error value when status is 'error', an empty
state message when the forecast list is empty, and otherwise render
ForecastList. Then use ForecastDashboard from src/App.tsx.
```

Review the diff. It should touch `src/components/ForecastDashboard.tsx` and `src/App.tsx`, equivalent to:

```tsx
// src/components/ForecastDashboard.tsx
import { useForecasts } from '../hooks/useForecasts';
import { ForecastList } from './ForecastList';

export function ForecastDashboard() {
  const { status, forecasts, error } = useForecasts();

  if (status === 'loading') {
    return <p role="status">Loading forecasts…</p>;
  }

  if (status === 'error') {
    return <p role="alert">Couldn't load forecasts: {error}</p>;
  }

  if (forecasts.length === 0) {
    return <p>No forecasts yet.</p>;
  }

  return <ForecastList forecasts={forecasts} />;
}
```

Accept this diff only if all three non-happy-path states are present and `App.tsx`'s change is limited to rendering `ForecastDashboard`.

## Step 5 - Tests

Send this prompt as its own message:

```
In tests/ForecastDashboard.test.tsx, add tests for ForecastDashboard
covering: the loading state on initial render, the error state when the
fetch rejects, and a populated state rendering the correct number of
cards. Mock fetchForecasts from src/api/forecastApi.ts rather than
calling the real network.
```

Review the diff. You're looking for new test cases added to the existing file, mocking `fetchForecasts` and asserting on each of the three states, without touching the two existing starter tests.

## Step 6 - Run the Suite and Review Everything Together

```bash
npm test
```

With all four pieces correctly in place, you should see the two starter tests plus your new ones passing. Now review the complete diff across all five files as a whole, as if you were approving a pull request. Confirm every changed line traces back to one of your five requests.

## Guardrails

- **One file / one concern per request**, never bundle two steps into one message.
- **No fake or sample production data** in any file, including tests, mock the API function, don't hardcode assumed backend behavior.
- **No new dependencies** beyond what's already in `package.json`.
- **Read every diff before accepting**, never use "Accept All."

## Troubleshooting

| Symptom | Likely Cause | Fix |
|---|---|---|
| Step 3's components fetch data themselves | The request wasn't scoped narrowly enough | Reject it, and re-send Step 3's prompt, emphasizing "neither component should fetch data itself" |
| The dashboard shows a blank screen instead of a loading/error/empty message | Step 4 wasn't accepted, or `App.tsx` wasn't updated to render `ForecastDashboard` | Re-check `src/App.tsx` and `ForecastDashboard.tsx` against the reference code above |
| `npm test` fails with a "fetch is not defined" error | Step 5's tests are hitting the real network instead of a mock | Re-check that `fetchForecasts` is mocked, not called directly, in the test file |
| Cards render but show `NaN%` for confidence | The backend's `confidence` field is a fraction (0–1), and the display math assumes something else | Compare against the exact `Math.round(forecast.confidence * 100)` expression in Step 3 |

## Definition of Done

- [ ] The dashboard fetches and renders real forecasts from your running backend, matching the reference code above.
- [ ] Each of the five pieces was requested, reviewed, and accepted **separately**.
- [ ] `npm test` shows all tests passing, including the two original starter tests.
- [ ] You reviewed the combined diff across all five files as a whole.

## Looking Ahead

Your dashboard is now functionally complete but not yet battle-tested. This afternoon's Lab 4 intentionally breaks something in what you just built, first visually, then at the code-quality level, so you get practice diagnosing and repairing your own generated code.
