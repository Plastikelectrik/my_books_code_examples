#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 60
# require-mcp.sh - abort if grafana is not connected
set -euo pipefail

claude --bare -p "Summarize alerts firing now." \
  --mcp-config ci/mcp.json \
  --allowedTools "mcp__grafana__list_alerts" \
  --permission-mode dontAsk \
  --output-format stream-json --verbose |
while IFS= read -r line; do
  type="$(jq -r '.type + "/" + (.subtype // "")' \
    <<<"$line")"
  if [ "$type" = "system/init" ]; then
    ok="$(jq -r '[.mcp_servers[]
      | select(.name=="grafana" and
               .status=="connected")] | length' \
      <<<"$line")"
    [ "$ok" -ge 1 ] || {
      echo "grafana MCP not connected" >&2
      exit 1; }
  fi
  [ "$type" = "result/success" ] && \
    jq -r '.result' <<<"$line"
done
