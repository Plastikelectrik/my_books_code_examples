#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 88
# build-multiarch.sh <service> <tag>
set -euo pipefail

svc="${1:?service}"; tag="${2:?tag}"
repo="registry.lumen.io/$svc"

docker buildx inspect lumen-builder >/dev/null 2>&1 \
  || docker buildx create --name lumen-builder --use

docker buildx build \
  --platform linux/amd64,linux/arm64 \
  --provenance=true --sbom=true \
  -t "$repo:$tag" \
  --push "services/$svc"
