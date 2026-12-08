#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 48
# review-dockerfiles.sh - ad hoc subagent in CI
set -euo pipefail

prompt="Review changed Dockerfiles for root users,
unpinned base images, missing HEALTHCHECK and
secrets in layers. Output a severity table."

agents="$(jq -n --arg p "$prompt" '{
  "docker-reviewer": {
    description: "Reviews Dockerfiles",
    prompt: $p,
    tools: ["Read", "Glob", "Grep",
            "Bash(git diff *)"],
    model: "sonnet"
  }}')"

claude -p "Use docker-reviewer on this branch." \
  --agents "$agents" \
  --permission-mode dontAsk \
  --output-format text
