#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 87
# build-debug.sh <dir> - plain-progress build log
set -uo pipefail

dir="${1:?build context}"
log="build-$(date +%s).log"

DOCKER_BUILDKIT=1 docker build \
  --progress=plain --no-cache \
  -t debug/build "$dir" > "$log" 2>&1
rc=$?
echo "exit=$rc log=$log"
[ $rc -eq 0 ] && exit 0

grep -n -E 'ERROR|error:|failed|denied' "$log" \
  | tail -n 20
tail -n 60 "$log" | claude -p \
  "Docker build failed. Using this log and the \
Dockerfile in $dir, give the root cause and a \
minimal fix. Mention if it is arch-specific." \
  --allowedTools "Read" --output-format text
