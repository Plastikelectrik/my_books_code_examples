#!/usr/bin/env bash
set -euo pipefail

targets=(
  bun-linux-x64
  bun-linux-arm64
  bun-darwin-arm64
  bun-windows-x64
)

for target in "${targets[@]}"; do
  bun build --compile --minify --sourcemap \
    --target="$target" ./index.ts \
    --outfile "dist/taskforge-${target#bun-}"
done
