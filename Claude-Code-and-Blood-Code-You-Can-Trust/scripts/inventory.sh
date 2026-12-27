#!/usr/bin/env bash
# One row for each package from outside
set -euo pipefail
printf '%-10s %-9s %-14s %s\n' package version caps ffi
grep -oE '^ +name: "[^"]+"' package.lock |
  cut -d'"' -f2 | sort -u |
while read -r name; do
  blood pkg why "$name" 2>/dev/null | awk -v n="$name" '
    NR == 1       { version = $2 }
    /^ *caps:/     { sub(/^ *caps: */, ""); caps = $0 }
    /allow_ffi:/   { ffi = $2 }
    END {
      printf "%-10s %-9s %-14s %s\n", n, version, caps, ffi
    }'
done
