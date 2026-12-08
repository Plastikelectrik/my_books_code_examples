#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 59
# classify-failure.sh - structured triage of a log
set -euo pipefail

schema='{
 "type": "object",
 "properties": {
  "category": {"type": "string", "enum": [
    "test", "lint", "build", "infra",
    "flaky", "dependency", "unknown"]},
  "summary": {"type": "string"},
  "retry_recommended": {"type": "boolean"},
  "owner_hint": {"type": "string"}
 },
 "required": ["category", "summary",
              "retry_recommended"]
}'

tail -n 300 "${1:?log file}" | claude --bare -p \
  "Classify this CI failure." \
  --output-format json --json-schema "$schema" \
  --model haiku \
  | jq '.structured_output'
