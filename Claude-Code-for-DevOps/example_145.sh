#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 145
# Fail if any third-party action is not SHA-pinned
set -euo pipefail

bad="$(grep -rhoE 'uses:\s*[^ ]+@[^ ]+' .github \
  | sed -E 's/uses:\s*//' \
  | grep -vE '^(actions|github)/' \
  | grep -vE '@[0-9a-f]{40}$' || true)"

if [ -n "$bad" ]; then
  echo "Unpinned third-party actions:"
  echo "$bad" | sort -u
  exit 1
fi
echo "All third-party actions pinned."
