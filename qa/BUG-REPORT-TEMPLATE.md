# Bug report template

Email to **tarinagarwal@gmail.com**.
Subject: `[LGTM QA] {test-id}: {one-line summary}`
Prefix severity in the subject: `[BLOCKER] [CRITICAL] [HIGH] [MEDIUM] [LOW]`.

```
Test ID:            e.g. Test 3.6
Severity:           BLOCKER | CRITICAL | HIGH | MEDIUM | LOW
Browser + version:  e.g. Chrome 130 on Windows 11
URL at failure:
Steps I actually took (note any divergence from the manual):
  1.
  2.
Expected:
Actual:

Screenshot:         (attached, not inline)

Browser console:
```
<paste console output here in a code block>
```

Network HAR:        (attached if a request looks off — right-click > Save all as HAR)
Extra (auth bugs):  Cookies panel screenshot for .looksgoodtomeow.in before + after
Extra (webhook):    X-GitHub-Delivery header / Dodo webhookId
```
```

## Quick severity guide
- **BLOCKER** — feature unusable, data lost, money charged incorrectly.
- **CRITICAL** — major flow broken, workaround exists.
- **HIGH** — visible UX bug on a common path.
- **MEDIUM** — edge case / uncommon path.
- **LOW** — cosmetic, copy nit.
