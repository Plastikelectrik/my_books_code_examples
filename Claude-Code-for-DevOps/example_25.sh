#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 25
# check_certs.sh - print days until expiry per host
set -euo pipefail

warn_days="${WARN_DAYS:-21}"
while read -r host; do
  [ -z "$host" ] && continue
  end="$(echo | openssl s_client -connect \
    "$host:443" -servername "$host" 2>/dev/null \
    | openssl x509 -noout -enddate 2>/dev/null \
    | cut -d= -f2)"
  if [ -z "$end" ]; then
    echo "$host ERROR could-not-read"; continue
  fi
  left=$(( ( $(date -d "$end" +%s) - $(date +%s) ) \
    / 86400 ))
  status="OK"
  [ "$left" -lt "$warn_days" ] && status="WARN"
  echo "$host $status $left"
done
