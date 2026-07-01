# QA payloads

Deliberately-broken files used to force specific LGTM review verdicts and security
findings. They are **excluded from the TypeScript build** so they never break the clean
baseline — copy the one you need onto a fresh test branch when the manual tells you to.

| File | Used by test(s) | Purpose / expected result |
|---|---|---|
| `vulnerable.js` | Test 3.6 | Hardcoded API key + `eval` + SQL injection → verdict **REQUEST_CHANGES**, ≥1 critical, inline comments. |
| `stylistic.ts` | Test 3.7 | Unused var, missing JSDoc, non-idiomatic loop → verdict **COMMENT** (medium only, no critical/high). |
| `test-unpinned.yml` | Tests 3.9, 5.3, 3.17 | `actions/checkout@main` (unpinned) + `permissions: write-all` → `workflow.unpinned-action-checkout`, `workflow.permissions-write-all`. Copy to `.github/workflows/test.yml`. |
| `danger.yml` | Tests 5.4, 5.5, 5.6 | `pull_request_target` + checkout of PR head SHA → `workflow.pull-request-target-with-head-checkout` (**critical**, block). Copy to `.github/workflows/danger.yml`. |
| `forged-webhook.json` | Test 3.15 | Minimal forged `pull_request` payload for the webhook-signature curl test. Referenced by `qa/scripts/test-3.15-forged-webhook.sh`. |

## How to use (typical flow)

```bash
# example: Test 3.6 REQUEST_CHANGES
git checkout main && git pull
git checkout -b qa-3-6-blockers
cp qa-payloads/vulnerable.js ./vulnerable.js
git add vulnerable.js && git commit -m "QA 3.6 known vulns"
git push -u origin qa-3-6-blockers
# then open a PR titled "QA 3.6 known vulns" on GitHub
```

For workflow payloads, copy into `.github/workflows/` (not the repo root):

```bash
# example: Test 3.9 / 5.3 unpinned action
git checkout -b qa-3-9-ci-security
cp qa-payloads/test-unpinned.yml .github/workflows/test.yml
git add .github/workflows/test.yml && git commit -m "QA 3.9 ci-security"
git push -u origin qa-3-9-ci-security
```

See `qa/BRANCH-CHEATSHEET.md` for the full per-test list.
