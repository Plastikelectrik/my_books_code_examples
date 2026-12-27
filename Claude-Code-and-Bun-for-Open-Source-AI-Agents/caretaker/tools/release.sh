#!/usr/bin/env bash
# Use: tools/release.sh 0.2.0
set -euo pipefail
version=${1:?Say which version}

test -z "$(git status --porcelain)" || {
  echo "There are changes that have not been saved"; exit 1; }
grep -q "^## $version" CHANGELOG.md || {
  echo "CHANGELOG.md does not mention $version"; exit 1; }

bun install --frozen-lockfile
bun run check
bun run licenses
bun tools/mutate.ts
bun tools/ready.ts

echo "Everything is ready. If you agree:"
echo "  git tag -a v$version -m v$version && git push --tags"
