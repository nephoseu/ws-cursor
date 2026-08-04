# Project Forecasting Dashboard

A React + TypeScript (Vite) frontend starter — the shared starting point for
**Session 1.2: Frontend Integration and Context-Bound State Management** of the
**Cursor AI-Powered Engineering Program**.

This is a deliberately clean, empty canvas. There's no fetch logic, no
`api/`, `types/`, or `components/` folders yet, and no dashboard-specific
styling to speak of — verifying the backend contract, writing the shared
types, and building all of that is exactly what Labs 1–4 of this session
walk through.

## Before You Start: The Backend

This frontend is nothing without the backend from **Session 1.1** running
alongside it. Before anything else:

```bash
cd project-forecasting-api      # your completed Session 1.1 repo
npm install
npm run dev                     # starts the API on http://localhost:3000
```

Confirm it's alive:

```bash
curl http://localhost:3000/api/forecasts
```

If that doesn't return real forecast data, fix the backend first — everything
in this session assumes it's already working.

## Important: Open the Backend in a Second Cursor Window

Lab 1 (Contract-Binding Audit) has you verify the backend's real response
shapes by asking Cursor questions *inside the backend repo itself*, then
switching back to this frontend repo to write the matching types.

- [ ] Open `project-forecasting-api` as its own Cursor window (a **separate**
      window, not a folder added to this one).
- [ ] Open `project-forecasting-dashboard` (this project) as its own Cursor
      window too.
- [ ] Practice switching between the two — Lab 1 has you go back and forth
      several times in a single lab.

Every "reference the backend" instruction in this session's labs assumes
both windows are open and ready. If Cursor's answers in this frontend
window seem to be guessing at the backend's shape instead of quoting it
exactly, that's expected — this frontend window can only see its own
files. That's *why* Lab 1 has you verify facts in the backend window first,
then hand-write the result here, rather than asking this window to guess
across repos.

## Lab 1 Preflight Checklist

Before you start Lab 1 (Contract-Binding Audit & Shared Types):

- [ ] Backend running on `http://localhost:3000` (see above)
- [ ] `npm install` and `npm test` both pass in this project (see below)
- [ ] Both projects open, each in its own Cursor window (see above)

## Getting Started: The Frontend

In a **second terminal**, from this project:

```bash
npm install
npm test                        # should show 2 passing starter tests
npm run dev                     # starts the dashboard on http://localhost:5173
```

Open the URL it prints. You should see a plain page titled "Project
Forecasting Dashboard" with a short welcome message — that's the whole app,
on purpose.

## How This Will Talk to the Backend

`vite.config.ts` already includes a dev-server proxy:

```ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    },
  },
},
```

This means any fetch you write later (Lab 3) against a **relative** path
like `fetch('/api/forecasts')` is transparently forwarded by Vite to the
real backend on port 3000. The browser sees a same-origin request to
`localhost:5173`, so CORS never becomes an issue — you don't need to add
CORS headers to the backend, and you must **never hardcode**
`http://localhost:3000` (or any other port) in frontend code. Lab 3 calls
this out explicitly the first time you write a fetch call.

This has already been verified end-to-end: with both servers running,
a relative request to `/api/forecasts/1` through the Vite dev server
returns the same real data as calling the backend directly.

## Project Structure — What's Already Here

```
project-forecasting-dashboard/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts             ← the /api proxy and Vitest config live here
├── .gitignore
├── src/
│   ├── main.tsx
│   ├── App.tsx                 ← the whole app, for now
│   ├── App.css
│   ├── index.css
│   ├── setupTests.ts           ← jest-dom matchers for Vitest
│   ├── utils/
│   │   └── formatDate.ts       ← small date helper — Exercise 2's target
│   └── styles/
│       └── dashboard.css       ← pre-built .forecast-card / .forecast-grid rules
└── tests/
    └── ForecastDashboard.test.tsx   ← 2 starter tests (formatDate), grows in Lab 3
```

`formatDate.ts` and `dashboard.css` are pre-built on purpose — they're small,
finished pieces of plumbing (a date formatter, some grid/card CSS) that
aren't themselves the point of any lab, the same way Session 1.1's starter
shipped with a working list endpoint so Lab 2A/2B/3 could focus on the
*missing* piece instead of re-deriving something already settled.

## Project Structure — What You'll Add

By the end of Session 1.2, you'll have added at least:

```
src/
├── types/
│   └── forecast.types.ts       ← Lab 1, hand-typed from the verified contract
├── api/
│   └── forecastApi.ts          ← Lab 3, uses a relative /api path
├── hooks/
│   └── useForecasts.ts         ← Lab 3, owns the fetch + loading/error/success status
└── components/
    ├── ForecastDashboard.tsx   ← Lab 3, the container — renders the right state
    ├── ForecastList.tsx        ← Lab 3, presentational
    └── ForecastCard.tsx        ← Lab 3, presentational
```

## Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the Vite dev server (with the `/api` proxy) |
| `npm run build` | Type-checks and builds a production bundle to `dist/` |
| `npm test` | Runs the test suite once (Vitest) — passes with 2 starter tests out of the box |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs oxlint |

## No Fake Production Data

Same rule as Session 1.1: everything you'll render here is the same small,
obviously-synthetic sample data the backend already serves (`Project Atlas`,
`Project Nova`, etc.). Never substitute real customer or production data into
any exercise.

## Used Across Session 1.2

- **Exercise 1 / 2** — first Ask-mode question against this repo, then one
  small Inline Edit on `formatDate.ts`
- **Lab 1** — verify the backend's real response and error shapes (Ask mode,
  in the backend window), then hand-write `src/types/forecast.types.ts` here
  to match exactly
- **Lab 2A / 2B** — Ask for a structural breakdown (components, state, UI
  states, the `minConfidence` filtering tradeoff), then Plan the six files
  Lab 3 will build — no code yet
- **Lab 3** — Agent builds the API client, the `useForecasts` hook, and the
  components, one scoped request at a time, handling loading/error/empty/
  success and finishing with mocked tests
- **Lab 4** — Part A: diagnose a screenshot-evidenced CSS regression,
  root-cause-first. Part B: audit your own Lab 3 code with Debug mode for
  four seeded issues — unsafe HTML rendering, unnecessary re-renders,
  duplicated state, and weak error handling — fixing each one separately
