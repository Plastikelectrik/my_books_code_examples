#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 65
# test-classifier.sh - run against stored logs
set -euo pipefail
pass=0; fail=0

while IFS='|' read -r log want; do
  got="$(bash classify-failure.sh "tests/logs/$log" \
    | jq -r '.category')"
  if [ "$got" = "$want" ]; then
    pass=$((pass+1))
  else
    fail=$((fail+1))
    echo "FAIL $log: want=$want got=$got"
  fi
done < tests/logs/expected.txt

echo "pass=$pass fail=$fail"
[ "$fail" -eq 0 ]
