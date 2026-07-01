# lgtm-qa-sandbox

A small, clean TypeScript/Node project used as the **sandbox codebase for LGTM (Looks Good To Meow) end-to-end QA**.

Connect this repository to the LGTM GitHub App, index it, and run the
[LGTM QA Test Manual](../LGTM-QA-Test-Manual.md) against it.

## What's here

- `src/` — a minimal in-memory Todo HTTP service (clean, idiomatic; safe to APPROVE).
- `.github/workflows/ci.yml` — a **safe, pinned** CI workflow (the clean baseline).
- `qa-payloads/` — deliberately-broken files used to force specific review verdicts and
  security findings. **These are not part of the build** (excluded in `tsconfig.json`).
  Copy them onto a test branch when the manual tells you to. See `qa-payloads/README.md`.
- `qa/` — QA helpers: per-test branch cheat-sheet, curl scripts, and the sign-off tracker.

## Local sanity check (optional)

```bash
npm install
npm run typecheck   # should pass clean
npm run build       # emits to dist/
```

## Where to start in the manual

1. Chapter 2 — sign in to `app.looksgoodtomeow.in` with your QA GitHub account.
2. Chapter 3, Test 3.1 — install the GitHub App on this repo.
3. Chapter 3, Test 3.2 — connect + index this repo.
4. Then work forward. See `qa/BRANCH-CHEATSHEET.md` for which payload each test needs.
