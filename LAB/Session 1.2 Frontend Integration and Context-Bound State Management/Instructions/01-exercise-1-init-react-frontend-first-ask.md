# Exercise 1: Initialize the React Frontend & First Ask

**Program:** Cursor AI-Powered Engineering Program. Session 1.2: Frontend Integration and Context-Bound State Management
**Duration:** ~15 minutes
**Format:** The instructor demonstrates this exact sequence first, you then repeat it on your own machine.

---

## Objective

Get the **Project Forecasting Dashboard** starter repo running locally, open it in Cursor, and use **Ask mode** to confirm Cursor understands both the new frontend and its relationship to the backend from Session 1.1 before any code is generated.

## Before You Start

- [ ] You completed Session 1.1 (backend `project-forecasting-api` repo working locally, all 9 tests passing).
- [ ] You have the `project-forecasting-dashboard` starter repository available to clone or already cloned locally.
- [ ] Node.js LTS and npm are installed and working (`node -v`, `npm -v`).
- [ ] You watched the instructor's demo of this exact sequence.

## Repo Reference

| Path | Purpose |
|---|---|
| `src/main.tsx` | React entry point, mounts `<App />` |
| `src/App.tsx` | Renders the dashboard shell, currently a placeholder, `ForecastDashboard` doesn't exist yet |
| `src/utils/formatDate.ts` | Small shared date-formatting helper. Today's Exercise 2 target |
| `src/styles/dashboard.css` | Pre-built `.forecast-card` / `.forecast-grid` styles, ready for Lab 3 to import |
| `package.json` | Vite + React + TypeScript + Vitest/React Testing Library, already configured |
| `tests/ForecastDashboard.test.tsx` | 2 starter tests, passes cleanly out of the box |

You don't need to understand the whole repo yet, this exercise is about getting Cursor running against it and confirming the backend is reachable, not about the code itself.

## Steps

1. Open a terminal inside your copy of `project-forecasting-dashboard` and run:

   ```bash
   npm install
   npm test
   ```

   Confirm both starter tests pass before continuing.

2. In a **separate** terminal, start your Session 1.1 backend (`project-forecasting-api`) so it's listening on `http://localhost:3000`. The dashboard will call this API throughout Session 1.2.

3. Open `project-forecasting-dashboard` as a Cursor workspace (root folder open, not a subfolder). Sign in with the **organization-approved account** if you're on a new machine.

4. Switch to **Ask mode**.

5. Ask the question below, exactly as written:

   ```
   What does this frontend project do, based on the folder structure and
   package.json? What backend does it expect to call, and how do you know?
   ```

6. Read Cursor's answer and compare it against the real folder structure and `package.json`. Confirm the answer references actual files it read (e.g. `src/App.tsx`, `package.json`) and correctly infers this is meant to consume the Project Forecasting API from Session 1.1, rather than a generic React project description.

## Guardrails

- **Ask mode only** - do not switch to Agent mode yet.
- **Do not modify any files** during this exercise.
- Use the **org-approved account**, not a personal one.

## Definition of Done

- [ ] `npm install` and `npm test` succeed on the unmodified starter repo (2 starter tests pass).
- [ ] Your Session 1.1 backend is running locally on port 3000.
- [ ] Ask mode returned an answer that references real files from this repo and correctly identifies its relationship to the backend.
- [ ] No files were modified.
