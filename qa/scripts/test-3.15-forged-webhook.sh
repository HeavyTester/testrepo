#!/usr/bin/env bash
# Test 3.15 — Webhook signature verification rejects forged payloads.
# Expected: HTTP 401 and body {"error":"Invalid signature"}. NO PR #99999 created.
# If this returns 200, it is a P0 security bug (webhook signature bypass).
set -euo pipefail

API="${LGTM_API_URL:-https://api.looksgoodtomeow.in}"
PAYLOAD="$(dirname "$0")/../../qa-payloads/forged-webhook.json"
DELIVERY="qa-3-15-$(date +%s)"

echo "POST ${API}/webhooks/github  (delivery=${DELIVERY})"
curl -i -X POST "${API}/webhooks/github" \
  -H "Content-Type: application/json" \
  -H "X-GitHub-Event: pull_request" \
  -H "X-GitHub-Delivery: ${DELIVERY}" \
  -H "X-Hub-Signature-256: sha256=0000000000000000000000000000000000000000000000000000000000000000" \
  --data-binary @"${PAYLOAD}"

echo
echo "---"
echo "PASS if: status 401, body {\"error\":\"Invalid signature\"}, and no PR #99999 in /prs."
echo "Delivery ID to send to Tarin for DB-side confirmation: ${DELIVERY}"
