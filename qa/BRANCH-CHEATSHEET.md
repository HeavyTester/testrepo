# QA branch cheat-sheet

Copy-paste git recipes for every test that needs a branch/PR against this repo.
Run these from inside your local clone of the connected sandbox repo. Assumes the
default branch is `main`. Always start each recipe from a fresh `main`.

```bash
git checkout main && git pull
```

---

## Chapter 3 — Code review pipeline

### Test 3.3 — first review fires (~90s)
```bash
git checkout -b qa-3-3-first-review
printf '\nQA marker 3.3\n' >> README.md
git commit -am "QA 3.3 first review" && git push -u origin qa-3-3-first-review
# open PR titled "QA 3.3 first review" -> watch app.looksgoodtomeow.in/prs
```

### Test 3.5 — force APPROVE (trivial doc change)
```bash
git checkout -b qa-3-5-approve
printf '\n<!-- typo fix -->\n' >> README.md
git commit -am "QA 3.5 trivial doc change" && git push -u origin qa-3-5-approve
# PR title: "QA 3.5 trivial doc change" -> expect verdict Approved
```

### Test 3.6 — force REQUEST_CHANGES (known vulns)
```bash
git checkout -b qa-3-6-blockers
cp qa-payloads/vulnerable.js ./vulnerable.js
git add vulnerable.js && git commit -m "QA 3.6 known vulns" && git push -u origin qa-3-6-blockers
# PR title: "QA 3.6 known vulns" -> expect Changes Requested + inline comments on vulnerable.js
```

### Test 3.7 — force COMMENT (stylistic only)
```bash
git checkout -b qa-3-7-comment
cp qa-payloads/stylistic.ts ./src/stylistic.ts
git add src/stylistic.ts && git commit -m "QA 3.7 stylistic" && git push -u origin qa-3-7-comment
# PR title: "QA 3.7 stylistic" -> expect Commented (0 critical/high)
```

### Test 3.9 / 3.17 — CI-security check (unpinned action)
```bash
git checkout -b qa-3-9-ci-security
cp qa-payloads/test-unpinned.yml .github/workflows/test.yml
git add .github/workflows/test.yml && git commit -m "QA 3.9 ci-security" && git push -u origin qa-3-9-ci-security
# PR title: "QA 3.9 ci-security" -> expect "LGTM Security" check in the Checks tab
# 3.17 fix (re-green): edit test.yml -> actions/checkout@v4 + permissions: contents: read, push again
```

### Test 3.10 — re-review on synchronize (reuse any open 3.5-3.7 branch)
```bash
git checkout qa-3-5-approve    # or whichever branch
echo "// resync" >> src/format.ts
git commit -am "resync" && git push
# expect a NEW review run on the new head SHA; old review preserved
```

---

## Chapter 5 — LGTM Security scanner

### Test 5.3 — manual scan finds unpinned action + write-all
Ensure `main` (or the enrolled branch) contains an unpinned/`write-all` workflow.
Fastest: merge the 3.9 branch, OR add it directly to a branch the monitor scans.
Then click **Run scan now** on `/dashboard/security/repos/:repoId`.

### Test 5.4 / 5.5 / 5.6 — push-triggered critical (pull_request_target)
```bash
git checkout -b qa-push-scan
cp qa-payloads/danger.yml .github/workflows/danger.yml
git add .github/workflows/danger.yml && git commit -m "QA 5.4 danger workflow" && git push -u origin qa-push-scan
# open a PR against main -> expect auto scan, critical finding
# workflow.pull-request-target-with-head-checkout, inline comment, failing LGTM Security check
```

---

## Chapter 6 — CLI (needs the CLI installed + logged in)

Most CLI tests run against this same connected repo. Key one:

### Test 6.8 — review a working-tree diff
```bash
git checkout -b qa/test-review
# make a real one-line change, e.g.:
printf '\nconsole.log("qa marker");\n' >> src/index.ts
lgtm review        # human output
lgtm review --json > /tmp/review.json   # Test 6.9 scripting form
```

---

## Notes
- Delete branches on GitHub after each test to keep the repo tidy:
  `git push origin --delete <branch>` (or use the GitHub UI).
- If a review escalates unexpectedly (e.g. 3.7 -> request_changes), the manual says
  accept it and reset the offending change. See Test 3.7 edge-case note.
