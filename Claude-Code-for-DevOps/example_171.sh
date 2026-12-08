#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 171
# bootstrap-agent-setup.sh <library-dir> <target>
set -euo pipefail

lib="$(cd "${1:?library dir}" && pwd)"
dst="$(cd "${2:?target repo}" && pwd)"

copy() {  # relative path
  local src="$lib/$1" out="$dst/$1"
  if [ -e "$out" ]; then
    echo "skip   $1 (exists)"
  else
    mkdir -p "$(dirname "$out")"
    cp -R "$src" "$out"
    echo "added  $1"
  fi
}

for p in .claude/settings.json .claude/hooks \
         .claude/rules .claude/skills \
         .claude/agents scripts/container-check.sh \
         scripts/chart-check.sh; do
  [ -e "$lib/$p" ] && copy "$p"
done
chmod +x "$dst"/.claude/hooks/* 2>/dev/null || true
grep -q '^CLAUDE.local.md$' "$dst/.gitignore" \
  2>/dev/null || echo 'CLAUDE.local.md' \
  >> "$dst/.gitignore"
echo "Next: write CLAUDE.md (Appendix B) and run"
echo "/agent-setup-check in a session."
