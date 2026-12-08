#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 35
# PreToolUse hook for Edit|Write: protect paths
set -euo pipefail

input="$(cat)"
path="$(jq -r '.tool_input.file_path // empty' \
  <<<"$input")"
rel="${path#"$CLAUDE_PROJECT_DIR"/}"

case "$rel" in
  infra/live/prod/*|.github/workflows/*)
    if [ "${ALLOW_PROTECTED_EDITS:-0}" != "1" ]; then
      jq -n --arg r "$rel" '{
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason:
            ("Protected path: " + $r +
             ". Ask the user to unlock it.")
        }}'
      exit 0
    fi ;;
esac
exit 0
