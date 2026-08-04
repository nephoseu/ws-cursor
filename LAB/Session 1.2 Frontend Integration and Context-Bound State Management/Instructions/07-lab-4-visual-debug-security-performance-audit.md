# Lab 4: Visual Debug & Security/Performance Audit Loop

**Program:** Cursor AI-Powered Engineering Program. Session 1.2: Frontend Integration and Context-Bound State Management
**Duration:** 60 minutes
**Repo:** `project-forecasting-dashboard`

## Objective

Practice two related repair skills on your own Lab 3 dashboard:

- **Part A**: diagnose a purely visual regression using a screenshot and Cursor's image/browser context, root-cause-first, exactly like Session 1.1's test-driven repair loop but for layout instead of test failures.
- **Part B**: audit your own generated frontend code with **Debug mode** for four specific classes of frontend risk: unsafe HTML rendering, unnecessary re-renders, duplicated state, and weak error handling.

## Before You Start

- [ ] You completed Lab 3 (dashboard rendering real forecasts, all tests passing).
- [ ] You watched the instructor's live debugging demo immediately before this lab.
- [ ] Your Session 1.1 backend is still running on `http://localhost:3000`.

---

## Part A - Visual Regression: Break It, Screenshot It, Fix It

### Seed the Layout Bug

In `src/styles/dashboard.css`, find this rule:

```css
.forecast-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1rem;
}
```

Change the `grid-template-columns` line to:

```css
  grid-template-columns: 1fr;
```

That's the only change. It silently collapses the responsive card grid into a single squished column, no matter how many forecasts load or how wide the browser window is.

### Step 1 - Run It and Capture a Screenshot

Start the dev server (`npm run dev`), open the dashboard in a browser, and confirm the cards are stacked in one narrow column instead of a grid. Take a screenshot of the broken layout — use Cursor's built-in browser tools if available, or a plain screenshot.

### Step 2 - Ask for Root Cause First, From the Image

Attach the screenshot and send:

```
This dashboard should show forecast cards in a responsive multi-column
grid, but it's rendering as a single squished column instead, as shown
in this screenshot. Find the root cause in the CSS before proposing a
fix.
```

A correct root-cause answer will point specifically at `grid-template-columns: 1fr` in `src/styles/dashboard.css`, and explain that a single fixed track ignores the `auto-fill`/`minmax` pattern needed for a responsive grid, not just "the CSS is wrong."

### Step 3 - Request a Scoped Fix

Once the root cause is confirmed, send:

```
Propose a fix limited to src/styles/dashboard.css. Don't touch any
component files.
```

The fix should restore `grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));`.

### Step 4 - Apply and Re-Verify Visually

Refresh the browser (or re-screenshot) and confirm the cards render as a responsive grid again.

---

## Part B - Security & Performance Audit With Debug Mode

### Seed Four Issues

Make these four changes to your Lab 3 code, each is a realistic mistake Agent-generated code can introduce, and each is deliberately isolated so you can diagnose and fix them one at a time. Follow each step in order; where a step needs a new import, that's called out explicitly.

**1. Unsafe HTML rendering** - in `src/components/ForecastCard.tsx`, change only the `<h3>` line:

```tsx
<h3>{forecast.projectName}</h3>
```

to:

```tsx
<h3 dangerouslySetInnerHTML={{ __html: forecast.projectName }} />
```

No import changes needed for this one. The rest of `ForecastCard.tsx` stays exactly as Lab 3 left it.

**2. Unnecessary re-renders** - in `src/components/ForecastDashboard.tsx`, make two small edits:

First, add a nested component definition inside the component body, right after the `useForecasts()` line:

```tsx
function Header() {
  return <h2>Forecast Dashboard</h2>;
}
```

Then render it at the top of each of the four returns, wrapping the existing content in a fragment:

```tsx
return (
    <>
      <Header />
      {status === 'loading' && <p role="status">Loading forecasts…</p>}
      {status === 'error' && <p role="alert">Couldn't load forecasts: {error}</p>}
      {status === 'success' && forecasts.length === 0 && <p>No forecasts yet.</p>}
      {status === 'success' && forecasts.length > 0 && <ForecastList forecasts={forecasts} />}
    </>
  );
```

A new `Header` function identity gets created on every render, so React treats it as a brand-new component type each time instead of reusing the same one.

**3. Duplicated state** - still in `ForecastDashboard.tsx`, add a redundant local copy of the hook's data. First, add the import at the very top of the file:

```tsx
import { useState, useEffect } from 'react';
```

Then, right after the `Header` function, add:

```tsx
const [localForecasts, setLocalForecasts] = useState(forecasts);
useEffect(() => setLocalForecasts(forecasts), [forecasts]);
```

Finally, swap the two remaining references to `forecasts` for `localForecasts` — the empty check (`forecasts.length === 0` → `localForecasts.length === 0`) and the list render (`forecasts={forecasts}` → `forecasts={localForecasts}`). `localForecasts` and the hook's own `forecasts` can now drift out of sync — nothing keeps them coupled except that one effect.

> **If you see `Cannot find name 'useState'` or `'useEffect'`:** the import line from the first step above is missing. Add it as the very first line of the file.

Reference: the complete file after both edits:

```tsx
import { useState, useEffect } from 'react';
import { useForecasts } from '../hooks/useForecasts';
import { ForecastList } from './ForecastList';

export function ForecastDashboard() {
  const { status, forecasts, error } = useForecasts();

  function Header() {
    return <h2>Forecast Dashboard</h2>;
  }

  const [localForecasts, setLocalForecasts] = useState(forecasts);
  useEffect(() => setLocalForecasts(forecasts), [forecasts]);

  return (
    <>
      <Header />
      {status === 'loading' && <p role="status">Loading forecasts…</p>}
      {status === 'error' && <p role="alert">Couldn't load forecasts: {error}</p>}
      {status === 'success' && localForecasts.length === 0 && <p>No forecasts yet.</p>}
      {status === 'success' && localForecasts.length > 0 && <ForecastList forecasts={localForecasts} />}
    </>
  );
}
```

> **If you see `Cannot find name 'useState'` or `'useEffect'`:** the `import { useState, useEffect } from 'react';` line at the top is missing. This is the single most common error in this step, the file above has it; double-check yours matches exactly.

**4. Weak error handling** - in `src/hooks/useForecasts.ts`, change only the `.catch()` block:

```ts
.catch((err: Error) => {
  if (cancelled) return;
  setError(err.message);
  setStatus('error');
});
```

to:

```ts
.catch((err: Error) => {
  console.log(err);
  setError(err.message);
});
```

> **Why keep the `setError(err.message)` line instead of deleting everything?** If you remove every call to `setError`, TypeScript's strict unused-variable check (`noUnusedLocals`) will fail the build with `'setError' is declared but its value is never read`, a real compile error, not the intended bug. Keeping this one line avoids that, while still leaving the real bug in place: `status` is never set to `'error'`, so the UI stays on `'loading'` forever no matter what `error` contains.

Run the app once after seeding all four to confirm it still "looks" like it mostly works. Three of the four issues (unsafe HTML, re-renders, duplicated state) are genuinely invisible, no compiler error, no failing test, nothing but a code-quality problem. The fourth (weak error handling) is a little different: it won't produce a compiler error, but it *will* make one test from Lab 3 fail (`shows an error state when the fetch rejects`) if you run `npm test` before fixing it. That's expected, treat the failing test as one more piece of evidence alongside Debug mode's review, not a sign something else broke.

### Step 1 - Audit With Debug Mode, One Issue at a Time

Switch to **Debug mode**. For each issue, ask Cursor to find it before you tell it what you seeded, this mirrors real code review, where you don't already know what's wrong.

```
Review src/components/ForecastCard.tsx, src/components/ForecastDashboard.tsx,
and src/hooks/useForecasts.ts for: unsafe HTML rendering, patterns that
cause unnecessary re-renders, duplicated state that could drift from its
source, and error handling that fails silently. For each one you find,
explain the risk before proposing a fix.
```

Confirm Cursor's answer correctly names all four issues and explains *why* each is a problem, for example, that `dangerouslySetInnerHTML` on `projectName` is an XSS risk if that field is ever user-editable, not just "this line looks unusual."

### Step 2 - Fix Each Issue With a Separate, Scoped Request

One at a time, request a fix limited to the file where the issue lives, never "fix all of these at once."

```
Fix only the unsafe HTML rendering issue in ForecastCard.tsx. Render
projectName as plain text.
```

Expected result, only the `<h3>` line changes back:

```tsx
<h3>{forecast.projectName}</h3>
```

```
Fix only the nested component definition in ForecastDashboard.tsx. Move
Header out of the component body.
```

Expected result, `Header` moves above `ForecastDashboard`, at module scope, so it's only ever created once:

```tsx
import { useForecasts } from '../hooks/useForecasts';
import { ForecastList } from './ForecastList';

function Header() {
  return <h2>Forecast Dashboard</h2>;
}

export function ForecastDashboard() {
  const { status, forecasts, error } = useForecasts();
  
  const [localForecasts, setLocalForecasts] = useState(forecasts);
  useEffect(() => setLocalForecasts(forecasts), [forecasts]);

  return (
    <>
      <Header />
      {status === 'loading' && <p role="status">Loading forecasts…</p>}
      {status === 'error' && <p role="alert">Couldn't load forecasts: {error}</p>}
      {status === 'success' && forecasts.length === 0 && <p>No forecasts yet.</p>}
      {status === 'success' && forecasts.length > 0 && <ForecastList forecasts={forecasts} />}
    </>
  );
}
```

```
Fix only the duplicated state in ForecastDashboard.tsx. Render forecasts
directly from the hook instead of keeping a local copy.
```

Expected result, this should land you back on the exact file shown below: no `useState`/`useEffect` import, no `localForecasts`, `forecasts` used directly. If the previous fix (Header) is already applied, this second fix should produce **no diff at all beyond removing the duplicated-state lines**, if it changes anything else, reject it and re-scope.

```tsx
import { useForecasts } from '../hooks/useForecasts';
import { ForecastList } from './ForecastList';

function Header() {
  return <h2>Forecast Dashboard</h2>;
}

export function ForecastDashboard() {
  const { status, forecasts, error } = useForecasts();

  return (
    <>
      <Header />
      {status === 'loading' && <p role="status">Loading forecasts…</p>}
      {status === 'error' && <p role="alert">Couldn't load forecasts: {error}</p>}
      {status === 'success' && forecasts.length === 0 && <p>No forecasts yet.</p>}
      {status === 'success' && forecasts.length > 0 && <ForecastList forecasts={forecasts} />}
    </>
  );
}
```

```
Fix only the error handling in useForecasts.ts. A caught error must set
status to 'error' and store the message, not just log it.
```

Expected result — the `.catch()` block only:

```ts
.catch((err: Error) => {
  if (cancelled) return;
  setError(err.message);
  setStatus('error');
});
```

Review each diff before accepting, confirm it touches only the file named in that request.

### Step 3 - Re-Run Everything

```bash
npm test
```

Confirm all tests still pass, then manually re-check in the browser that the error state actually appears if you temporarily stop your backend (this proves Issue 4's fix works end-to-end, not just in code review).

## Guardrails

- **One issue, one fix, one message** - never ask Cursor to "fix all four at once."
- **Root cause (or risk) before fix** - for both the visual bug and each audit finding, get the explanation before the change.
- **Read every diff before accepting.**
- **Re-verify visually and by re-running tests** - a fix that compiles isn't necessarily a fix that works.

## Troubleshooting

| Symptom | Likely Cause | Fix |
|---|---|---|
| `Cannot find name 'useState'` / `'useEffect'` in ForecastDashboard.tsx | The new `import { useState, useEffect } from 'react';` line is missing | Add it as the first line of the file, see the complete file in Part B, Issues 2 & 3 |
| `'setError' is declared but its value is never read` when seeding Issue 4 | You deleted every call to `setError`, but the type-checker requires it to be used somewhere | Keep `setError(err.message);` in the catch block (just drop `setStatus('error')` and the `cancelled` check), see the exact snippet in Part B, Issue 4 |
| Debug mode's audit misses one of the four issues | The prompt didn't name specific files, so context was too broad | Re-ask, naming the three files explicitly, one risk category at a time if needed |
| The grid still looks broken after Part A's fix | The fix touched a different CSS rule, or `grid-template-columns` still says `1fr` | Compare against the exact reference rule in Part A, Step 3 |
| `npm test` shows 1 failing test right after seeding Issue 4 | Expected, the error-handling bug breaks the Lab 3 "error state" test until you fix it in Step 2 | Not a problem to solve now; it should turn green again once Issue 4 is fixed |
| The error state never appears even after fixing Issue 4 | Your backend is still running, so there's no real error to trigger | Temporarily stop the backend, refresh the dashboard, confirm the error UI, then restart the backend |

## Definition of Done

- [ ] The layout regression was root-caused from a screenshot before any fix was proposed, and the fix was scoped to the CSS file only.
- [ ] All four seeded code-quality issues were identified by Debug mode with a stated risk, before any fix.
- [ ] Each of the four fixes was requested, reviewed, and accepted **separately**.
- [ ] `npm test` passes, and you manually confirmed the error state appears when the backend is unreachable.

## Looking Ahead

This is the last lab of Session 1.2. The same discipline, root cause before fix, one scoped change at a time, verify beyond "it compiles", carries forward into every remaining session of the program.
