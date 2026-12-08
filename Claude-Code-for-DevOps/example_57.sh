#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 57
# explain-build.sh - root cause of a failed build
set -euo pipefail

log="${1:?path to build log}"
tail -n 400 "$log" | claude -p \
  "This is the end of a failed CI build log.
Explain the root cause in 3 sentences, then give
the single most likely fix. No preamble." \
  --output-format text
