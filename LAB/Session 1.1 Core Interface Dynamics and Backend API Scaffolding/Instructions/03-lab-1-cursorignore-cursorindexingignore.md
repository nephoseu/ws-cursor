# Lab 1: Create .cursorignore & .cursorindexingignore

**Program:** Cursor AI-Powered Engineering Program. Session 1.1: Core Interface Dynamics and Backend API Scaffolding
**Duration:** 60 minutes
**Repo:** `project-forecasting-api` (the shared starter repo used throughout Session 1.1)


## Objective

Create two new files at the root of your `project-forecasting-api` repo, `.cursorignore` and `.cursorindexingignore` with the correct content in each, then verify your understanding using Ask mode.

By the end of this lab you will have:
1. A `.cursorignore` file, written by hand, that hides secrets/credentials from every Cursor AI feature.
2. A `.cursorindexingignore` file, written by hand, that keeps bulky, irrelevant folders out of Cursor's background indexing.
3. A short verification exchange with Ask mode confirming you understand the difference.

## Before You Start

- [ ] You have `project-forecasting-api` open as a Cursor workspace (root folder open, not a subfolder).
- [ ] You have a working terminal panel inside Cursor (View → Terminal, or `` Ctrl+` ``).
- [ ] You watched the instructor's demo of this exact sequence.
- [ ] `npm install` has been run at least once, so `node_modules/` exists in your project (this makes step 2 concrete, you'll actually see the folder you're excluding).


## Background: Two Files, Two Different Jobs

| File | What it controls | Who reads it |
|---|---|---|
| **`.cursorignore`** | A **hard exclusion** from AI context and edits. Anything matched here is completely invisible to Ask, Agent, Plan, and Debug, they cannot read it, quote it, or edit it. | Use for secrets, credentials, `.env` files, keys. |
| **`.cursorindexingignore`** | A **performance/relevance exclusion** from background indexing and codebase-wide search only. Files here are not secret, they're just bulky and not useful to search through. | Use for `node_modules/`, build output, logs, coverage reports. |

Both files use the same pattern syntax as a standard `.gitignore` (one pattern per line, `#` for comments, trailing `/` for directories, `*` as a wildcard, `!` to re-include something an earlier pattern excluded).


## Step 1 - Create `.cursorignore`

### 1a. Create the empty file

Open the integrated terminal at the root of `project-forecasting-api` and run the command for your OS:

```bash
# macOS / Linux
touch .cursorignore
```

```powershell
# Windows (PowerShell)
New-Item -ItemType File .cursorignore
```

> **Using Windows?** `touch` is a macOS/Linux command and doesn't exist in PowerShell by default. That's the `CommandNotFoundException` you'll see if you try it there. Use the `New-Item` command above instead, or the Explorer alternative below.

*(Alternative, works on any OS: in the Cursor file Explorer, right-click the root folder → **New File** → type `.cursorignore` → press Enter.)*

### 1b. Open it and paste this exact content

Open `.cursorignore` in the editor and type or paste the following, **by hand, do not ask Cursor's Agent to generate this for you**:

```gitignore
# Secrets & credentials
# Never let any AI feature (Ask, Agent, Plan, Debug) read or edit these,
# even to "just look at the structure." This is a hard exclusion.

.env
.env.*

# Common secret file patterns — this sample repo doesn't have any of
# these yet, but add the patterns now, as a habit, before they're needed.
**/secrets/**
**/keys/**
*.pem
*.key
secrets.json
credentials.json
```

### 1c. Save the file

`Cmd/Ctrl + S`.

### 1d. (Optional refinement) Keep `.env.example` readable

Because `.env.*` matches **any** file starting with `.env.`, it will also match `.env.example` even though that file has no secrets in it (it's just a template). If you'd like Cursor to still be able to read `.env.example` for reference, add a negation line right after `.env.*`:

```gitignore
.env
.env.*
!.env.example
```

The `!` means "un-exclude this one file, even though a pattern above matched it." This is optional — either version is acceptable for this lab, but it's worth understanding why the negation is needed.


## Step 2 - Create `.cursorindexingignore`

### 2a. Create the empty file

In the same terminal:

```bash
# macOS / Linux
touch .cursorindexingignore
```

```powershell
# Windows (PowerShell)
New-Item -ItemType File .cursorindexingignore
```

### 2b. Open it and paste this exact content

```gitignore
# Indexing / search exclusions only
# Nothing here is secret. These are just large, generated, or irrelevant
# folders that shouldn't be indexed or searched — it slows Cursor down
# and clutters results with noise instead of your actual source code.

# Dependencies
node_modules/

# Build output
dist/
build/

# Test coverage reports
coverage/

# Logs
*.log

# OS / editor artifacts
.DS_Store
.vscode/
.idea/
```

### 2c. Save the file

`Cmd/Ctrl + S`.

### 2d. Confirm the folders actually exist (so this is concrete, not abstract)

In the terminal:

```bash
# macOS / Linux
ls -la
```

```powershell
# Windows (PowerShell)
Get-ChildItem -Force
```

You should see `node_modules/` (from `npm install`) at the root. If you've run `npm run build` at any point, you'll also see `dist/`. These are exactly the folders `.cursorindexingignore` is now keeping out of Cursor's index.


## Step 3 - Verify With Ask Mode

Switch to **Ask mode** and ask the question below, **exactly as written**:

```
Explain the difference between .cursorignore and .cursorindexingignore
in this project. Do not modify any files.
```

A good answer should say, in its own words, something equivalent to:
- `.cursorignore` blocks AI features from reading or editing the matched files entirely (secrets/credentials).
- `.cursorindexingignore` only keeps matched files out of background indexing/search, it doesn't block AI features from reading a file directly if you reference it explicitly.

### 3a. A second verification prompt (recommended)

Ask a follow-up to make sure the exclusion is actually doing something, not just present as text:

```
Based on .cursorignore, list the categories of files in this repo that
you would never read or edit, without revealing any of their actual
contents.
```

Cursor should describe the *categories* (env files, secrets, keys) without needing to open them, because it's reading the **pattern list itself** (the `.cursorignore` file is not excluded from itself), not the excluded files.


## Guardrails

- Write the **secrets-related patterns in `.cursorignore` by hand**. Do not delegate that step to Agent. Configuration that governs what the AI is allowed to see should not itself be generated by the AI without your review.
- **Ask mode only** for the verification steps (3 and 3a), zero file edits during those steps.
- Both files use standard gitignore-style glob patterns, no special Cursor-only syntax.

## Definition of Done

- [ ] `.cursorignore` exists at the repo root with the exact content from Step 1b (with or without the Step 1d negation).
- [ ] `.cursorindexingignore` exists at the repo root with the exact content from Step 2b.
- [ ] You ran `ls -la` (or `Get-ChildItem -Force` on Windows) and can see the real `node_modules/` (and possibly `dist/`) folders being excluded.
- [ ] Ask mode's explanation in Step 3 matches the Background table above, in your own words, you could explain the difference to someone else.
- [ ] No files were modified during the Step 3 / 3a verification prompts.

## Troubleshooting

| Symptom | Likely Cause | Fix |
|---|---|---|
| `touch : The term 'touch' is not recognized...` | You're on Windows PowerShell, `touch` is a macOS/Linux-only command | Use `New-Item -ItemType File .cursorignore` instead, or create the file via the Cursor file Explorer |
| Ask mode's answer is vague or generic | You didn't reference the actual file names in your prompt | Re-ask, explicitly naming `.cursorignore` and `.cursorindexingignore` |
| You don't see `node_modules/` with `ls -la` / `Get-ChildItem -Force` | `npm install` hasn't been run yet in this repo | Run `npm install` first, then re-check |
| Unsure if a pattern belongs in one file or the other | — | Ask yourself: *"Would it be a problem if an AI feature read this file's contents?"* Yes → `.cursorignore`. No, it's just large/irrelevant → `.cursorindexingignore` |
| `.env.example` seems to disappear from AI context | `.env.*` matches it too | Add the `!.env.example` negation line from Step 1d |
| npm : File C:\nvm4w\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system | PowerShell's execution policy is blocking local scripts, including `npm.ps1` | In the current PowerShell session, run: `powershell\nSet-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned\n`. Then retry your command (`npm install`, `npm run dev`, etc.). This change applies only to the current PowerShell window and will reset when you close it.

## Looking Ahead

These two files carry forward unchanged for the rest of Session 1.1 (and into Session 1.2). You won't need to touch them again after today.
