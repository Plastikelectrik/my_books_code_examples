#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 146
# iac-scan.sh - scan infra and charts, triage
set -euo pipefail

checkov -d infra/ -d charts/ --quiet --compact \
  -o json > checkov.json || true

jq '[.. | objects | select(has("check_id"))
     | select(.check_result.result=="FAILED")]
    | length' checkov.json

claude -p "Triage checkov.json: group failed checks \
by check_id, classify each group as FIX-NOW, \
FIX-LATER, ACCEPT (with reason) or FALSE-POSITIVE, \
and list the 5 fixes with most impact." \
  --allowedTools "Read" --output-format text
