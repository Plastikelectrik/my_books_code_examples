#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 95
# chart-check.sh <chart> <values> [k8s-version]
set -euo pipefail

chart="${1:?chart}"; values="${2:?values file}"
kver="${3:-1.33.0}"
out="$(mktemp)"

helm lint "$chart" -f "$values"
helm template check "$chart" -f "$values" > "$out"
kubeconform -strict -summary \
  -kubernetes-version "$kver" \
  -ignore-missing-schemas "$out"

# Server-side dry run (staging only, read-only RBAC
# is not enough: needs a role with create verbs)
if [ "${DRY_RUN_SERVER:-0}" = "1" ]; then
  kubectl --context stg apply --dry-run=server \
    -f "$out" >/dev/null && echo "server dry-run OK"
fi
