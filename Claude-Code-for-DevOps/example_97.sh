#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 97
# deprecations.sh <target-version>
set -euo pipefail
target="${1:?e.g. v1.34.0}"

pluto detect-files -d charts/ -d k8s/ \
  --target-versions k8s="$target" -o json \
  > pluto-files.json || true
pluto detect-helm --target-versions \
  k8s="$target" -o json > pluto-helm.json || true

jq -s '[.[].items[]?] | length' \
  pluto-files.json pluto-helm.json
