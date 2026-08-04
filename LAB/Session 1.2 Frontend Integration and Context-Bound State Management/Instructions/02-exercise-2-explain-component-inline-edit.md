# Exercise 2: Explain a File & Make One Small Inline Edit

**Program:** Cursor AI-Powered Engineering Program. Session 1.2: Frontend Integration and Context-Bound State Management
**Duration:** ~15 minutes
**Format:** The instructor demonstrates this exact sequence first, you then repeat it on your own machine.

---

## Objective

Chain **Ask** (understand) into **Inline Edit** (one safe, reviewed change) on a small frontend utility file, the same discipline from Session 1.1's Exercise 2, now applied to frontend code. Reading a diff before accepting it is still the single most important habit in this workshop.

## Before You Start

- [ ] You completed Exercise 1 (dashboard repo installed, tests passing, backend reachable).
- [ ] Your copy of `project-forecasting-dashboard` is open in Cursor.

## Repo Reference

| Path | Purpose |
|---|---|
| `src/utils/formatDate.ts` | Small shared date-formatting helper, the target file for this exercise |

## Steps

1. Open `src/utils/formatDate.ts` in your own copy of the project.
2. In **Ask mode**, ask Cursor to explain the file:

   ```
   Explain what this file does and why it's written this way.
   ```

3. Read the explanation and skim the real file yourself to confirm it matches.
4. Select the exported function in the file.
5. Press **Cmd/Ctrl+K** to open **Inline Edit**.
6. Request exactly one small, safe, clearly-scoped edit:

   ```
   Add a comment above the exported function explaining what it does and
   what date format it returns.
   ```

7. **Read the full diff before accepting it.** Confirm it touches only the requested lines. Nothing else changed, nothing unrequested was added.
8. Accept the change only if you can say out loud, exactly what changed and why.

## Guardrails

- **Exactly one edit**, do not chain a second request in the same exercise.
- The edit must be **reversible** and touch only the lines you asked about.
- **Do not accept the diff** until you can explain it yourself.

## Definition of Done

- [ ] Ask produced an accurate explanation of `src/utils/formatDate.ts`.
- [ ] Inline Edit added exactly one comment, touching no other lines.
- [ ] You reviewed the diff before accepting.

## If Something Goes Wrong

If Inline Edit proposes anything beyond the one requested comment (e.g. reformatting the whole file, changing the date format, renaming the function), **reject it** and re-request more narrowly, for example: "Only add the comment. Don't change the function's behavior or formatting." This is a normal, expected correction, not a failure.

## Looking Ahead

`formatDate` is used later today, unchanged, by `ForecastCard` when you build the dashboard in Lab 3, keep it working exactly as it does now.
