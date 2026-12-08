#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 38
# SessionStart hook: describe the live environment
set -uo pipefail
cat >/dev/null   # consume the event JSON

ctx="$(kubectl config current-context 2>/dev/null \
  || echo none)"
ident="$(aws sts get-caller-identity \
  --query Arn --output text 2>/dev/null \
  || echo none)"
branch="$(git branch --show-current 2>/dev/null)"

echo "Live environment for this session:"
echo "- kube context: $ctx"
echo "- AWS identity: $ident"
echo "- git branch: ${branch:-detached}"
case "$ctx" in
  *prd*|*prod*)
    echo "- WARNING: production context is active."
    echo "  Use read-only commands only." ;;
esac
