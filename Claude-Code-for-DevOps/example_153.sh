#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 153
# run-and-record.sh <purpose> <prompt-file>
set -euo pipefail

purpose="${1:?purpose}"; pf="${2:?prompt file}"
out="$(claude --bare -p "$(cat "$pf")" \
  --settings ci/claude/settings.json \
  --permission-mode dontAsk --max-turns 30 \
  --max-budget-usd 2 --output-format json)"

jq -c --arg p "$purpose" \
  --arg repo "${GITHUB_REPOSITORY:-local}" '{
    purpose: $p, repo: $repo,
    cost_usd: .total_cost_usd,
    turns: .num_turns,
    is_error: .is_error,
    session: .session_id }' <<<"$out" \
  >> "${COST_LOG:-claude-costs.jsonl}"

jq -r '.result' <<<"$out"
