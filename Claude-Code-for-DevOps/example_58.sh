#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 58
# ci-claude.sh - wrapper for pipeline steps
set -euo pipefail

: "${ANTHROPIC_API_KEY:?missing API key}"
prompt_file="${1:?prompt file}"
shift

claude --bare -p "$(cat "$prompt_file")" \
  --append-system-prompt-file ci/claude/system.md \
  --settings ci/claude/settings.json \
  --permission-mode dontAsk \
  --max-turns 30 \
  --max-budget-usd 2 \
  --model sonnet \
  --output-format json \
  "$@"
