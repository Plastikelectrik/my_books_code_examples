#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 148
# audit-session.sh <session-id> [log]
set -euo pipefail
sid="${1:?session id}"
log="${2:-$HOME/.claude/audit.jsonl}"

jq -r --arg s "$sid" 'select(.session == $s)
  | [.ts, .tool, (.command // .file // "")]
  | @tsv' "$log" | cut -c1-120
