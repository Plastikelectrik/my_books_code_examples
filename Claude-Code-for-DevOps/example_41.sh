#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 41
# Notification hook: desktop or webhook alert
set -uo pipefail
msg="$(jq -r '.message // "Claude needs you"')"

if command -v notify-send >/dev/null; then
  notify-send "Claude Code" "$msg"
elif [ -n "${CHAT_WEBHOOK_URL:-}" ]; then
  jq -n --arg t "Claude Code: $msg" '{text:$t}' \
    | curl -fsS -X POST \
      -H 'Content-Type: application/json' \
      -d @- "$CHAT_WEBHOOK_URL" >/dev/null
fi
