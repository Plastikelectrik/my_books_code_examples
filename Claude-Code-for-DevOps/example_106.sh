#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 106
# drift-scan.sh <env> - detailed-exitcode per stack
set -uo pipefail

env="${1:?env}"
report="drift-$env-$(date +%F).txt"
: > "$report"

for dir in infra/live/"$env"/*/; do
  stack="$(basename "$dir")"
  terraform -chdir="$dir" init -input=false \
    >/dev/null 2>&1
  terraform -chdir="$dir" plan -input=false \
    -detailed-exitcode -refresh-only -no-color \
    > "/tmp/$stack.plan" 2>&1
  case $? in
    0) echo "$stack: clean" >> "$report" ;;
    2) echo "$stack: DRIFT" >> "$report"
       grep -E '^  [#~+-]' "/tmp/$stack.plan" \
         | head -n 40 >> "$report" ;;
    *) echo "$stack: ERROR" >> "$report" ;;
  esac
done
cat "$report"
