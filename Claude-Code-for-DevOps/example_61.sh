#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 61
# drift-review.sh - investigate then report
set -euo pipefail
opts=(--permission-mode dontAsk --output-format json
      --allowedTools "Bash(terraform plan *),Read")

sid="$(claude -p "Run terraform plan in \
infra/live/staging/network and list any drift." \
  "${opts[@]}" | jq -r '.session_id')"

claude -p "For each drifted resource, guess whether \
the change was manual or from another stack." \
  --resume "$sid" "${opts[@]}" | jq -r '.result'

claude -p "Write a Markdown report for the team." \
  --resume "$sid" "${opts[@]}" \
  | jq -r '.result' > drift-report.md
