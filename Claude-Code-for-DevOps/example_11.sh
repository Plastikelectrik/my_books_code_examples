#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 11
# run-agent.sh - start Claude Code in a container
set -euo pipefail

repo="$(cd "${1:-.}" && pwd)"
docker run --rm -it \
  -e ANTHROPIC_API_KEY \
  -v "$repo":/home/agent/work \
  --network bridge \
  lumen/claude-ops:latest
