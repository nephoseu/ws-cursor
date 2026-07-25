# Exercise 2 — Explain a File & Make One Small Edit

**Program:** Cursor AI-Powered Engineering Program - Session 1.1: Core Interface Dynamics and Backend API Scaffolding
**Duration:** ~15 minutes
**Format:** The instructor demonstrates this exact sequence first, you then repeat it on your own machine.

---

## Objective

Chain **Ask** (understand) into **Inline Edit** (one safe, reviewed change) on the same file - and practice reading a diff before accepting it. Reading a diff before approving it is the single most important habit in this entire workshop.

## Before You Start

- [ ] You completed Exercise 1 (Cursor installed, signed in, Ask mode used successfully).
- [ ] Your copy of the Project Forecasting API repository is open in Cursor.

## Repo Reference

| Path | Purpose |
|---|---|
| `src/utils/format.ts` | Small shared formatting helpers - the target file for this exercise |

## Steps

1. Open `src/utils/format.ts` in your own copy of the project.
2. In **Ask mode**, ask Cursor to explain the file:

```
Explain what this file does and why it's written this way.
```

3. Read the explanation and skim the real file yourself to confirm it matches.
4. Select the exported function in the file.
5. Press **Cmd/Ctrl+K** to open **Inline Edit**.
6. Request exactly one small, safe, clearly-scoped edit:

```
Add a comment above the exported function explaining what it does.
```

7. **Read the full diff before accepting it.** Confirm it touches only the requested lines — nothing else changed, nothing unrequested was added.
8. Accept the change only if you can say out loud, to yourself or a neighbor, exactly what changed and why.

## Guardrails

- **Exactly one edit** - do not chain a second request in the same exercise.
- The edit must be **reversible** and touch only the lines you asked about.
- **Do not accept the diff** until you can explain it yourself.

## Definition of Done

- [ ] Ask produced an accurate explanation of `src/utils/format.ts`.
- [ ] Inline Edit added exactly one comment, touching no other lines.
- [ ] You reviewed the diff before accepting - and can explain the change to a partner.

## If Something Goes Wrong

If Inline Edit proposes anything beyond the one requested comment (e.g. reformatting the whole file, renaming something), **reject it** and re-request more narrowly - for example: "Only add the comment. Don't change anything else in the file." This is a normal, expected correction, not a failure.
