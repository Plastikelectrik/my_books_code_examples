#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 141
# secret-scan.sh - scan full history, JSON report
set -euo pipefail

gitleaks detect --source . --log-opts="--all" \
  --redact --report-format json \
  --report-path gitleaks.json --exit-code 0

jq -r '.[] | [.RuleID, .File, .Commit[0:8],
  .Date[0:10]] | @tsv' gitleaks.json \
  | sort -u | column -t
jq 'length' gitleaks.json
