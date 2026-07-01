#!/usr/bin/env bash
# Test 1.16 — Cross-subdomain redirects (run with JS not involved — curl only).
# PASS if: www->apex is 308; apex/docs* -> docs subdomain; docs/{apex-only} -> apex;
# http -> https upgrade; no redirect chain > 2 hops.
set -euo pipefail

check () {
  echo "== curl -sSI $1 =="
  curl -sSI "$1" | grep -iE "^HTTP|^location"
  echo
}

check "https://www.looksgoodtomeow.in/"          # expect 308 -> https://looksgoodtomeow.in/
check "https://looksgoodtomeow.in/docs"          # expect 3xx -> docs.looksgoodtomeow.in/docs
check "https://docs.looksgoodtomeow.in/pricing"  # expect 3xx -> looksgoodtomeow.in/pricing
check "https://docs.looksgoodtomeow.in/glossary/byok" # expect 3xx -> apex
check "http://looksgoodtomeow.in/"               # expect https upgrade
check "https://app.looksgoodtomeow.in/pricing"   # edge: expect redirect to apex /pricing (NOT SPA 404)
