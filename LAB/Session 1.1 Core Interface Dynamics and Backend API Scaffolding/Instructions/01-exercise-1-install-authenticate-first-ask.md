# Exercise 1: Install, Authenticate & First Ask

**Program:** Cursor AI-Powered Engineering Program. Session 1.1: Core Interface Dynamics and Backend API Scaffolding
**Duration:** ~10 minutes
**Format:** The instructor demonstrates this exact sequence first, you then repeat it on your own machine.

---

## Objective

Confirm your machine is correctly set up and authenticated, and take your first look at Ask mode — by repeating exactly what the instructor just demonstrated.

## Before You Start

- [ ] You have the Project Forecasting API starter repository available to clone or already cloned locally.
- [ ] You have your organization-approved Cursor account credentials.
- [ ] You watched the instructor's demo of this exact sequence.

> **Windows or macOS?** Every command in this lab (npm, Cursor prompts) works identically on both. The only OS-specific terminal commands in Session 1.1 are in Lab 1 (`touch` / `ls -la` vs. their Windows equivalents).

## Repo Reference

This exercise uses the shared starter repository used throughout Session 1.1:

| Path | Purpose |
|---|---|
| `src/server.ts` | Express entry point: middleware, startup, route mounting |
| `package.json` | Project configuration and dependencies |

You don't need to understand the whole repo yet, this exercise is about getting Cursor running, not about the code itself.

## Steps

1. Open Cursor on your own machine (install it first if you haven't already).
2. Open a terminal inside your copy of the Project Forecasting API repository.
3. Sign in using the **organization-approved account**, not a personal account.
4. Switch to **Ask mode**.
5. Ask the question below, exactly as written.

```
What does this project do, based on the folder structure and package.json?
```

6. Read Cursor's answer and compare it against the real folder structure. Confirm the answer references actual files it read (e.g. `src/server.ts`, `package.json`) rather than a generic description.

## Guardrails

- **Ask mode only**, do not switch to Agent mode yet.
- **Do not modify any files** during this exercise.
- Use the **org-approved account**, not a personal one.

## Definition of Done

- [ ] You are signed in with the org-approved account.
- [ ] Ask mode returned an answer that references real files from your repo (not a generic description).
- [ ] No files were modified.
