---
description: Review and harden a legacy shell
  script. Use when asked to fix, review or make
  safe an existing .sh file.
argument-hint: "<path/to/script.sh>"
allowed-tools: Read, Edit, Bash(shellcheck *),
  Bash(bash -n *)
---

Script: $0

1. Read it. List risks by severity (critical:
   data loss or wrong-target operations; high:
   quoting, error handling; medium: style).
2. List the behavior changes your fix will make.
   STOP and wait for my confirmation.
3. After confirmation, rewrite following
   .claude/rules/bash.md and scripts/template.sh.
   Keep the external interface (arguments, exit
   codes, output format) unless agreed otherwise.
4. Verify: `bash -n` and `shellcheck -S warning`.
