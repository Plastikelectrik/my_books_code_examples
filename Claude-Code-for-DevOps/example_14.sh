#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 14
# triage.sh - read-only crashloop triage
set -euo pipefail

ns="${1:?namespace}"
app="${2:?app label}"

kubectl -n "$ns" get pods -l app="$app" -o wide
kubectl -n "$ns" describe deploy "$app" | tail -n 30
pod="$(kubectl -n "$ns" get pods -l app="$app" \
  -o jsonpath='{.items[0].metadata.name}')"
kubectl -n "$ns" logs "$pod" --previous --tail=50
kubectl -n "$ns" get events \
  --field-selector involvedObject.name="$pod" \
  --sort-by=.lastTimestamp | tail -n 15
