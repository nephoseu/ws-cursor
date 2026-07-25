# Project Forecasting API

A small Express + TypeScript backend for a project-forecasting tool - the shared starter
repository used throughout **Session 1.1: Core Interface Dynamics and Backend API
Scaffolding** of the **Cursor AI-Powered Engineering Program**.

This repo is intentionally small and realistic: enough structure to matter, small enough
to fully understand in a day. All sample data is obviously synthetic (`Project Atlas`,
`Project Nova`, etc.) - never real customer or production data.

## What's Here Today

| Path | Status |
|---|---|
| `src/server.ts` | Express entry point - middleware, health check, route mounting |
| `src/routes/forecast.routes.ts` | `GET /api/forecasts` (list) wired up |
| `src/controllers/forecast.controller.ts` | `listForecasts` implemented |
| `src/validators/forecast.validator.ts` | Validation for list query params only |
| `src/utils/format.ts` | Small formatting helpers |
| `src/types/forecast.types.ts` | The `Forecast` type |
| `src/data/forecasts.ts` | In-memory sample data (synthetic only) |
| `tests/forecast.test.ts` | Tests for the list endpoint and health check |

A single-resource lookup (`GET /api/forecasts/:id`) is **intentionally not implemented
yet** - discovering that gap, planning it, and building it is exactly what Labs 2A, 2B,
and 3 of Session 1.1 walk through.

## Getting Started

```bash
npm install
npm run dev      # starts the API on http://localhost:3000
```

Try it:

```bash
curl http://localhost:3000/health
curl http://localhost:3000/api/forecasts
curl "http://localhost:3000/api/forecasts?minConfidence=0.8"
```

## Running Tests

```bash
npm test
```

The suite should pass cleanly out of the box - it's the acceptance gate for every lab
in this session.

## Building

```bash
npm run build     # compiles to dist/
npm start         # runs the compiled build
```

## Project Structure

```
project-forecasting-api/
├── src/
│   ├── server.ts
│   ├── routes/
│   │   └── forecast.routes.ts
│   ├── controllers/
│   │   └── forecast.controller.ts
│   ├── validators/
│   │   └── forecast.validator.ts
│   ├── utils/
│   │   └── format.ts
│   ├── types/
│   │   └── forecast.types.ts
│   └── data/
│       └── forecasts.ts
├── tests/
│   └── forecast.test.ts
├── package.json
├── tsconfig.json
├── jest.config.js
├── .env.example
└── .gitignore
```
