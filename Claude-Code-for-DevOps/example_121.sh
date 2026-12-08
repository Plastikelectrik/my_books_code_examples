#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 121
# alert-history.sh - flatten alert events to CSV
set -euo pipefail

in="${1:?alerts.json export}"
jq -r '.[] | [ .labels.alertname,
  .labels.severity, .labels.service // "",
  .startsAt, .endsAt ] | @csv' "$in" \
  > alert-history.csv
wc -l alert-history.csv
