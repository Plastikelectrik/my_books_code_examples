#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 131
# handoff.sh <notes-file> - summary for next shift
set -euo pipefail

notes="${1:?notes file}"
claude -p "Read $notes and write a hand-off for the
next on-call engineer: current status, what is
confirmed, what is ruled out, actions taken with
times, open questions, and the next 3 steps.
Under 200 words." \
  --allowedTools "Read" --output-format text \
  | tee "${notes%.md}-handoff.md"
