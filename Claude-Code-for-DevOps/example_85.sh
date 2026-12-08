#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 85
# container-check.sh <service> - build and check
set -euo pipefail

svc="${1:?service name}"
dir="services/$svc"
tag="local/$svc:check"

echo "== hadolint =="
hadolint "$dir/Dockerfile" || true

echo "== build =="
start=$(date +%s)
docker build -q -t "$tag" "$dir" >/dev/null
echo "build_seconds=$(( $(date +%s) - start ))"

echo "== size =="
docker image inspect "$tag" \
  --format 'size_mb={{div .Size 1048576}}'

echo "== user =="
docker image inspect "$tag" \
  --format 'user={{.Config.User}}'

echo "== trivy (HIGH,CRITICAL) =="
trivy image --quiet --severity HIGH,CRITICAL \
  --format json "$tag" \
  | jq '[.Results[]?.Vulnerabilities[]?]
        | group_by(.Severity)
        | map({(.[0].Severity): length}) | add'
