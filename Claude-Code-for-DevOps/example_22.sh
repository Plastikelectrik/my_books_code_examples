#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 22
# memory-smoke.sh - does Claude know our rules?
set -euo pipefail

answer="$(claude -p \
  "Answer in one line: which kube context is \
production, and may you apply to it?" \
  --allowedTools "Read" --output-format text)"

echo "$answer"
echo "$answer" | grep -qi 'prd' || {
  echo "FAIL: production context not known" >&2
  exit 1
}
