#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 82
# render-diff.sh - diff rendered chart output
set -euo pipefail

chart="${1:?chart dir}"
values="${2:?values file}"
base="$(git merge-base origin/main HEAD)"
tmp="$(mktemp -d)"

git worktree add -q "$tmp/base" "$base"
helm template rel "$tmp/base/$chart" \
  -f "$tmp/base/$values" > "$tmp/before.yaml"
helm template rel "$chart" -f "$values" \
  > "$tmp/after.yaml"
git worktree remove --force "$tmp/base"

diff -u "$tmp/before.yaml" "$tmp/after.yaml" \
  || true
