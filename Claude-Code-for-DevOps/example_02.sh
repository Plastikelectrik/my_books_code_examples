#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 02
# repo-map.sh - print an onboarding map of a repo
set -euo pipefail

cd "${1:-.}"
claude -p "Give me a map of this repository for a new \
platform engineer: directories, path to production, \
and the three riskiest things you notice." \
  --allowedTools "Read,Glob,Grep" \
  --output-format text
