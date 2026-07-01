# LGTM QA — sign-off tracker

Mark each case as you go: **PASS / FAIL / BLOCKED / SKIP**. The "Type" column is
pre-classified so you know upfront what you can run yourself vs. what needs real
creds / real money / Tarin. File failures per the manual's email format.

Legend for **Type**:
- **RUN** — you can run this end-to-end yourself.
- **CREDS** — needs real GitHub/provider/API creds (do-able with a QA account + sandbox keys).
- **$$$** — charges a real card / mutates live billing. **Tarin only.**
- **TARIN** — blocked; only Tarin can execute (live-only env, disputes, server-log checks).
- **WIP** — feature not shipped in this version; do not test.

---

## Chapter 1 — Marketing Site & SEO (all RUN, signed-out)
| Test | Type | Status | Notes |
|---|---|---|---|
| 1.1 Landing hero/CTAs/pill | RUN | | |
| 1.2 Agent-pipeline visual + link strip | RUN | | |
| 1.3 Navbar mega-menu | RUN | | |
| 1.4 Resources dropdown scroll | RUN | | |
| 1.5 Mobile drawer + accordion | RUN | | |
| 1.6 Hub pages render | RUN | | |
| 1.7 Spoke pages | RUN | | |
| 1.8 Persona /for/* pages | RUN | | |
| 1.9 Product /product/* pages | RUN | | |
| 1.10 Legal pages | RUN | | |
| 1.11 Footer | RUN | | |
| 1.12 Docs subdomain entry | RUN | | |
| 1.13 404 behavior | RUN | | |
| 1.14 sitemap/robots | RUN | script: qa/scripts/test-1.14-sitemap-robots.sh |
| 1.15 JSON-LD rich results | RUN | needs Google Rich Results Test |
| 1.16 Cross-subdomain redirects | RUN | script: qa/scripts/test-1.16-redirects.sh |

## Chapter 2 — Auth & cross-subdomain sessions (ALL need a real GitHub account)
| Test | Type | Status | Notes |
|---|---|---|---|
| 2.1 First sign-up (OAuth) | CREDS | | |
| 2.2 Returning sign-in | CREDS | | |
| 2.3 Cross-subdomain auto-auth (apex) | CREDS | | |
| 2.4 Cross-subdomain auto-auth (docs) | CREDS | | |
| 2.5 Sign-out clears all subdomains | CREDS | | |
| 2.6 Session persists across restart | CREDS | | |
| 2.7 Network failure during callback | CREDS | | DevTools request-blocking |
| 2.8 Concurrent tabs reflect sign-out | CREDS | | |
| 2.9 /login no redirect loop | CREDS | | |
| 2.10 Apex/docs no bounce on refresh | CREDS | | |
| 2.11 Token expiry -> silent refresh | CREDS | | cookie manipulation |
| 2.12 User cancels GitHub auth | CREDS | | |
| 2.13 Sign-out from marketing surface | CREDS | | |

## Chapter 3 — GitHub App & review pipeline (CREDS: QA GitHub + BYOK key)
| Test | Type | Status | Notes |
|---|---|---|---|
| 3.1 Install GitHub App | CREDS | | |
| 3.2 Connect + index repo | CREDS | | |
| 3.3 First PR review ~90s | CREDS | | Pro-gated (auto-review) |
| 3.4 Real-time 6-agent streaming | CREDS | | |
| 3.5 Force APPROVE | CREDS | | payload: README typo |
| 3.6 Force REQUEST_CHANGES | CREDS | | payload: vulnerable.js |
| 3.7 Force COMMENT | CREDS | | payload: stylistic.ts |
| 3.8 Inline comments anchored, cap 25 | CREDS | | depends on 3.6 |
| 3.9 Check Run in Checks tab | CREDS | | payload: test-unpinned.yml |
| 3.10 Re-review on synchronize | CREDS | | |
| 3.11 Re-review on demand | CREDS | | |
| 3.12 Manual review from CLI | CREDS | | needs CLI |
| 3.13 Invalid BYOK key | CREDS | | |
| 3.14 Provider rate-limit/timeout | CREDS | | slow-model setup |
| 3.15 Webhook forgery rejected | RUN | script: qa/scripts/test-3.15-forged-webhook.sh (P0 if 200) |
| 3.16 Webhook idempotency (replay) | CREDS | | GitHub redeliver |
| 3.17 Branch protection gates merge | CREDS | | admin on repo |
| 3.18 Unenrolled repo webhook no-op | CREDS | | needs 2nd repo |

## Chapter 4 — BYOK & AI providers (CREDS: sandbox keys)
| Test | Type | Status | Notes |
|---|---|---|---|
| 4.1 Add valid OpenAI key | CREDS | | |
| 4.2 Reject invalid OpenAI key | CREDS | | fake string, no creds needed for the reject path |
| 4.3 Reject cross-provider key | CREDS | | needs Anthropic key |
| 4.4 Add Anthropic via API (UI gated) | CREDS | | ~₹0.001 charge |
| 4.5 Add Gemini via API (UI gated) | CREDS | | free metadata call |
| 4.6 Default provider auto-select | CREDS | | |
| 4.7 Change default model | CREDS | | |
| 4.8 Per-repo model override | CREDS | | |
| 4.9 Per-agent model assignment | WIP | SKIP | no UI/endpoint |
| 4.10 Key rotation | CREDS | | |
| 4.11 Remove a key | CREDS | | |
| 4.12 Plaintext redaction (all surfaces) | CREDS | | P0 if leak; server-log part needs Tarin |
| 4.13 Multi-provider routing | CREDS | | all 3 keys |
| 4.14 429 graceful degradation | CREDS | | |
| 4.15 Stored key opaque | TARIN | | server-side DB check |

## Chapter 5 — LGTM Security scanner (Pro-tier, CREDS)
| Test | Type | Status | Notes |
|---|---|---|---|
| 5.1 Enroll a connected repo | CREDS | | Pro |
| 5.2 Pro paywall (Free plan) | CREDS | | needs a Free account |
| 5.3 Manual scan < 60s | CREDS | | payload: test-unpinned.yml on default branch |
| 5.4 Push-triggered scan | CREDS | | payload: danger.yml |
| 5.5 Inline PR comments | CREDS | | |
| 5.6 Merge-block Check Run | CREDS | | branch protection |
| 5.7 Runtime watchdog audit entry | CREDS | | needs LGTM_TOKEN secret + action |
| 5.8 Policy editor reclassify | CREDS | | |
| 5.9 All 16 detectors present | CREDS | | |
| 5.10 Audit log + JSON/CSV export | CREDS | | |
| 5.11 Dismiss finding (FP) | CREDS | | |
| 5.12 Pause/resume monitor | CREDS | | |
| 5.13 Un-enroll, audit retained | CREDS | | |

## Chapter 6 — lgtm CLI (v2.1.1)
| Test | Type | Status | Notes |
|---|---|---|---|
| 6.1 Install + --version | RUN | | npm i -g @tarin/lgtm-cli |
| 6.2 doctor logged-out | RUN | | |
| 6.3 login (OAuth) | CREDS | | |
| 6.4 whoami | CREDS | | |
| 6.5 config set-key/model/show/remove | CREDS | | OpenAI key |
| 6.6 repo list | CREDS | | |
| 6.7 repo connect | CREDS | | |
| 6.8 review working-tree diff | CREDS | | |
| 6.9 review --json | CREDS | | |
| 6.10 review --pr N | CREDS | | |
| 6.11 --fail-on flag | WIP | SKIP | not registered in 2.1.1 |
| 6.12 pr list / pr view | CREDS | | |
| 6.13 notifications list/read/read-all | CREDS | | |
| 6.14 security scan/audit | CREDS | | |
| 6.15 analytics overview/top/trends | CREDS | | |
| 6.16 open routing | CREDS | | |
| 6.17 completion bash/zsh/fish | RUN | | login not required |
| 6.18 logged-out commands error | RUN | | |
| 6.19 401 mid-session | CREDS | | |
| 6.20 version-mismatch banner | WIP | SKIP | related update-notifier check is RUN |
| 6.21 logout clears session | CREDS | | |

## Chapter 7 — Pricing & Dodo Payments
| Test | Type | Status | Notes |
|---|---|---|---|
| 7.1 Free counter renders | RUN | | Free account |
| 7.2 Free blocks 21st review | CREDS | | needs counter at 19 (email Tarin to reset) |
| 7.3 Upgrade -> Dodo checkout | $$$ | | Tarin (redirect only; no charge until 7.4) |
| 7.4 Live purchase -> Pro | $$$ | | REAL MONEY ₹399 — Tarin only |
| 7.5 GST invoice email + download | $$$ | | post-7.4 |
| 7.6 Webhook forgery rejected | RUN | | curl, no creds |
| 7.7 Webhook idempotency (Svix replay) | TARIN | | needs signed payload from Dodo |
| 7.8 Renewal updates date | $$$ | | monthly, real charge |
| 7.9 Self-service cancellation | $$$ | | Pro account |
| 7.10 Refund auto-downgrades | $$$ | | Tarin |
| 7.11 Failed renewal -> grace -> demote | TARIN | | BLOCKED — Tarin only |
| 7.12 Grace ineligibility for Free | TARIN | | signed payload needed |
| 7.13 Chargeback downgrade | TARIN | | BLOCKED — Tarin only |

## Chapter 8 — Dashboard, settings, notifications, edge cases (CREDS: signed in)
| Test | Type | Status | Notes |
|---|---|---|---|
| 8.1 Dashboard PR list + filters | CREDS | | |
| 8.2 Empty state | CREDS | | |
| 8.3 Repos page list/search/sort | CREDS | | |
| 8.4 Focus-area toggles persist | CREDS | | |
| 8.5 Analytics charts | CREDS | | needs 3+ reviews |
| 8.6 Settings profile | CREDS | | |
| 8.7 Notification bell | CREDS | | |
| 8.8 Sidebar collapse | CREDS | | |
| 8.9 Error boundary | CREDS | | React DevTools |
| 8.10 Offline/network failure | CREDS | | |
| 8.11 Back/forward preserves state | CREDS | | needs 21+ PRs |
| 8.12 Mobile responsive 375px | CREDS | | |
| 8.13 Keyboard navigation | CREDS | | |
| 8.14 404 fallback | CREDS | | |
| 8.15 Cross-browser smoke | CREDS | | Chrome/FF/Safari(Edge) |

---

## Sign-off summary
| Chapter | Passed | Failed | Blocked | Date |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |
| 7 | | | | |
| 8 | | | | |

**Overall verdict:** ☐ GO   ☐ GO WITH CAVEATS   ☐ NO-GO
