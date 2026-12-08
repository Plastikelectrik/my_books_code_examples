#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 92
# layer-sizes.sh <image> - largest layers first
set -euo pipefail
img="${1:?image ref}"

docker history --no-trunc --format \
  '{{.Size}}\t{{.CreatedBy}}' "$img" \
  | grep -v '^0B' \
  | sort -h -r \
  | head -n 15 \
  | cut -c1-150
