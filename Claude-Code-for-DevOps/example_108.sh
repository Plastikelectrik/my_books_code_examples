#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 108
# module-callers.sh <module-name>
set -euo pipefail
mod="${1:?module name, e.g. sqs-queue}"

grep -rn --include='*.tf' -A2 \
  "source *= *\".*modules/$mod" infra/ \
  | grep -E 'source|version|ref=' \
  | sed 's/^infra\///'
