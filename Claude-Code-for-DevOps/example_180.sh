#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 180
# triage-all.sh - triage unavailable deployments
set -euo pipefail
mkdir -p reports

kubectl -n shop get deploy -o json | jq -r '
  .items[]
  | select((.status.availableReplicas // 0)
           < .spec.replicas)
  | .metadata.name' |
while read -r d; do
  echo "triaging $d" >&2
  claude -p "/lab-triage shop $d" \
    --permission-mode dontAsk \
    --max-turns 20 --max-budget-usd 0.5 \
    --output-format text > "reports/$d.md"
done
ls -1 reports
