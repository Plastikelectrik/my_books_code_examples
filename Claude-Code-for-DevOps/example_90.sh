#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 90
# sbom-find.sh <package> - search exported SBOMs
set -euo pipefail

pkg="${1:?package name}"
for f in sboms/*.spdx.json; do
  jq -r --arg p "$pkg" --arg f "$f" '
    .packages[]? | select(.name == $p)
    | "\($f)\t\(.name)\t\(.versionInfo)"' "$f"
done | column -t
