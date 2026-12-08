#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 96
# upgrade-preview.sh <release> <chart> <values> <ns>
set -euo pipefail

rel="${1:?}"; chart="${2:?}"; values="${3:?}"
ns="${4:?}"

helm diff upgrade "$rel" "$chart" -n "$ns" \
  -f "$values" --context 3 --no-color > diff.txt
lines=$(wc -l < diff.txt)
echo "diff lines: $lines"

claude -p "This is a helm diff for release $rel. \
List changes that restart pods, change selectors, \
alter resources or remove objects. Rate the risk \
and say whether a canary is advisable." \
  --allowedTools "Read" --output-format text \
  < diff.txt
