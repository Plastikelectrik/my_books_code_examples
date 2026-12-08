#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 05
# claude-diag.sh - gather Claude Code diagnostics
set -uo pipefail

out="claude-diag-$(date +%Y%m%d-%H%M%S).txt"
{
  echo "== host =="
  uname -a
  echo "== version =="
  claude --version
  echo "== doctor =="
  claude doctor
  echo "== settings files =="
  ls -l ~/.claude/settings.json .claude/ 2>/dev/null
} > "$out" 2>&1

echo "Diagnostics written to $out"
