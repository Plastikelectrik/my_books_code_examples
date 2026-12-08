#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 30
# test-skill.sh - smoke test for /image-audit
set -euo pipefail

out="$(claude -p "/image-audit" \
  --permission-mode dontAsk \
  --output-format json | jq -r '.result')"

echo "$out" | grep -q '| file' || {
  echo "FAIL: no table in output" >&2; exit 1; }
echo "$out" | grep -q 'LATEST-TAG' || {
  echo "FAIL: known latest tag not found" >&2
  exit 1; }
echo "PASS"
