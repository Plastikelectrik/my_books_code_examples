#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 179
# make-log.sh - noisy build log with one real error
set -euo pipefail
out="${1:-ci/build.log}"
{
  for i in $(seq 1 300); do
    echo "[step $i] compiling module_$i ... ok"
  done
  echo "WARNING: deprecated flag --legacy-peer-deps"
  echo "ERROR: tests/test_rates.py::test_quote_cache"
  echo "  AssertionError: expected ttl 300, got 0"
  echo "  config loaded from charts/rates/values-ci.yaml"
  for i in $(seq 301 400); do
    echo "[cleanup $i] removing tmp_$i ... ok"
  done
  echo "Build failed with 1 error"
} > "$out"
echo "wrote $out"
