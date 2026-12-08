---
description: Verify that this repository's Claude
  Code setup follows platform standards.
allowed-tools: Read, Glob, Grep,
  Bash(bash scripts/agent-setup-check.sh),
  Bash(wc *), Bash(jq *)
---

Run `bash scripts/agent-setup-check.sh` and then
review the results:

1. CLAUDE.md exists, < 200 lines, has sections
   Environments, Golden commands, Hard rules.
2. .claude/settings.json denies apply/destroy,
   state commands and secret paths; registers
   guard.py for Bash.
3. Every skill with side effects has
   disable-model-invocation: true.
4. Every subagent declares tools explicitly.
5. .mcp.json contains no literal tokens.
6. CI workflows: permissions declared, actions
   pinned, max-turns set, no bypassPermissions.

Output: PASS/FAIL per item with the file to fix.
