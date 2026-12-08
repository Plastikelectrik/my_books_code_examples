#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 78
# Opt in: git config core.hooksPath .githooks
set -euo pipefail

[ "${SKIP_CLAUDE_REVIEW:-0}" = "1" ] && exit 0
command -v claude >/dev/null || exit 0

echo "Running Claude pre-push review..." >&2
report="$(claude -p "/pr-review" \
  --permission-mode dontAsk \
  --max-turns 25 --output-format text)"
echo "$report"

if grep -q 'BLOCKER' <<<"$report"; then
  echo "BLOCKER findings: fix them or set" \
       "SKIP_CLAUDE_REVIEW=1 to bypass." >&2
  exit 1
fi
