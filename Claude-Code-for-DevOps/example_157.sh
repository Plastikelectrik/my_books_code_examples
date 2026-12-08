#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 157
# agent-setup-check.sh - facts for the setup review
set -uo pipefail
fail=0
check() { if eval "$2"; then echo "PASS $1"
  else echo "FAIL $1"; fail=1; fi; }

check "CLAUDE.md under 200 lines" \
  '[ "$(wc -l < CLAUDE.md)" -lt 200 ]'
check "settings denies terraform apply" \
  'jq -e ".permissions.deny | index(
    \"Bash(terraform apply *)\")" \
    .claude/settings.json >/dev/null'
check "guard hook registered" \
  'grep -q guard.py .claude/settings.json'
check "no literal bearer tokens in .mcp.json" \
  '! grep -Eq "Bearer [A-Za-z0-9]{20,}" .mcp.json'
check "no bypassPermissions in workflows" \
  '! grep -rq bypassPermissions .github/workflows'
check "max-turns set in every claude workflow" \
  '! grep -L "max-turns" $(grep -l claude-code-action \
    .github/workflows/*.yml) | grep -q .'
for s in .claude/skills/*/SKILL.md; do
  if grep -Eq "Bash\((kubectl (apply|delete)|helm \
upgrade|gh workflow run)" "$s"; then
    check "side-effect skill $(dirname "$s") manual" \
      "grep -q 'disable-model-invocation: true' $s"
  fi
done
exit $fail
