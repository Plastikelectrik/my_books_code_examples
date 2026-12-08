#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 21
# memory-report.sh - size of Claude memory files
set -euo pipefail

root="${1:-.}"
printf '%-45s %6s\n' "file" "lines"
find "$root" \
  \( -name CLAUDE.md -o -name CLAUDE.local.md \
     -o -path '*/.claude/rules/*.md' \) \
  -not -path '*/node_modules/*' -print0 |
while IFS= read -r -d '' f; do
  n=$(wc -l < "$f")
  flag=""
  [ "$n" -gt 200 ] && flag="  <- over 200"
  printf '%-45s %6d%s\n' "${f#$root/}" "$n" "$flag"
done
