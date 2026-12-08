#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 138
# runbook-coverage.sh - paging alerts with runbooks
set -euo pipefail

total=0; ok=0
while read -r alert url; do
  total=$((total+1))
  file="docs/runbooks/${url##*/}.md"
  if [ -f "$file" ]; then ok=$((ok+1))
  else echo "missing runbook: $alert -> $file"; fi
done < <(yq -r '.groups[].rules[]
  | select(.labels.severity == "page")
  | .alert + " " + .annotations.runbook' \
  observability/rules/*.yaml)

echo "coverage: $ok/$total"
