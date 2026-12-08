#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 40
# Stop hook: chart changes must render and lint
set -uo pipefail
input="$(cat)"

# Avoid loops: respect a stop already forced once
active="$(jq -r '.stop_hook_active // false' \
  <<<"$input")"
[ "$active" = "true" ] && exit 0

changed="$(git diff --name-only HEAD -- charts/ \
  | cut -d/ -f2 | sort -u)"
[ -z "$changed" ] && exit 0

errors=""
for chart in $changed; do
  out="$(helm lint "charts/$chart" 2>&1)" \
    || errors+=$'\n'"$out"
done
if [ -n "$errors" ]; then
  jq -n --arg e "$errors" '{decision: "block",
    reason: ("helm lint failed:" + $e)}'
fi
exit 0
