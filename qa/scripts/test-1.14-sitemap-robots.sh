#!/usr/bin/env bash
# Test 1.14 — sitemap.xml + robots.txt accessibility across all 3 subdomains.
# PASS if: sitemap 200 + xml content-type, exactly 52 <url> entries, robots 200
# text/plain on apex/app/docs, and robots contains the expected Disallow lines.
set -euo pipefail

APEX="https://looksgoodtomeow.in"

echo "== sitemap headers =="
curl -sSI "${APEX}/sitemap.xml" | grep -iE "^HTTP|^content-type"

echo
echo "== <url> count (expect 52) =="
curl -sS "${APEX}/sitemap.xml" | grep -c "<url>"

echo
echo "== robots.txt on all subdomains =="
for host in "looksgoodtomeow.in" "app.looksgoodtomeow.in" "docs.looksgoodtomeow.in"; do
  echo "--- ${host} ---"
  curl -sSI "https://${host}/robots.txt" | grep -iE "^HTTP|^content-type"
done

echo
echo "== robots.txt body (apex) — expect Sitemap + Disallow /dashboard,/auth/,/review/ =="
curl -sS "${APEX}/robots.txt"
