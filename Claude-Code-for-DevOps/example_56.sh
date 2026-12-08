#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 56
# alert-context.sh - enrich an alert with metrics
set -euo pipefail

alert="${1:?alert name}"
claude --bare -p \
  "Alert $alert fired. Query Prometheus for the \
underlying metric over the last 2 hours and \
describe the trend in 5 lines." \
  --mcp-config ci/mcp-grafana.json \
  --allowedTools "mcp__grafana__query_prometheus" \
  --permission-mode dontAsk \
  --output-format text
