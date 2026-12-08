#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 12
# ~/.claude/statusline.sh - ops-aware status line
input="$(cat)"
model="$(echo "$input" | jq -r '.model.display_name')"
ctx="$(kubectl config current-context 2>/dev/null)"
aws="${AWS_PROFILE:-default}"

printf '%s | k8s:%s | aws:%s' \
  "$model" "${ctx:-none}" "$aws"
