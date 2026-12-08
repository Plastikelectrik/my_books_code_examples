---
paths:
  - "**/*.sh"
  - "scripts/**"
---

# Bash standards
- Shebang `#!/usr/bin/env bash`, then
  `set -euo pipefail` (document any exception).
- Quote every expansion; use arrays for lists of
  arguments; never parse `ls`.
- `mktemp` for temp files, cleaned with
  `trap '...' EXIT`.
- Usage function and `${1:?}` checks for required
  arguments.
- Destructive scripts support `--dry-run` and
  default to it when stdout is a terminal.
- Must pass `shellcheck -S warning`.
- Log to stderr with a timestamp; data to stdout.
