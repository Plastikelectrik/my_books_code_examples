#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 36
# PostToolUse hook for Edit|Write: fmt and lint
set -uo pipefail

f="$(jq -r '.tool_input.file_path // empty')"
[ -f "$f" ] || exit 0

problems=""
case "$f" in
  *.tf|*.tfvars)
    terraform fmt "$f" >/dev/null
    dir="$(dirname "$f")"
    out="$(terraform -chdir="$dir" validate \
      -no-color 2>&1)" || problems="$out" ;;
  *.yaml|*.yml)
    out="$(yamllint -f parsable "$f" 2>&1)" \
      || problems="$out" ;;
  *.sh)
    out="$(shellcheck -f gcc "$f" 2>&1)" \
      || problems="$out" ;;
esac

if [ -n "$problems" ]; then
  jq -n --arg p "$problems" '{
    decision: "block",
    reason: ("Fix these issues:\n" + $p)}'
fi
exit 0
