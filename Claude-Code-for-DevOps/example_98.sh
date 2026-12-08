#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 98
# fleet-versions.sh - server and ingress versions
set -uo pipefail

printf '%-14s %-10s %s\n' context server ingress
for ctx in $(kubectl config get-contexts -o name); do
  ver="$(kubectl --context "$ctx" version -o json \
    2>/dev/null | jq -r '.serverVersion.gitVersion')"
  ing="$(kubectl --context "$ctx" -n ingress-nginx \
    get deploy -o jsonpath=\
'{.items[0].spec.template.spec.containers[0].image}' \
    2>/dev/null | sed 's/.*://')"
  printf '%-14s %-10s %s\n' "$ctx" "${ver:-?}" \
    "${ing:-none}"
done
