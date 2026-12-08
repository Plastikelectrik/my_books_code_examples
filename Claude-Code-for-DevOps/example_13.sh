#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 13
# require-claude-version.sh <min> - CI guard
set -euo pipefail

min="${1:?minimum version, e.g. 2.1.250}"
have="$(claude --version | awk '{print $1}')"

if [ "$(printf '%s\n%s\n' "$min" "$have" \
      | sort -V | head -n1)" != "$min" ]; then
  echo "Claude Code $have is older than $min" >&2
  exit 1
fi
echo "Claude Code $have >= $min"
