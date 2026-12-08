#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 119
# cron-inventory.sh <hosts-file> - ssh read-only
set -uo pipefail

while read -r host; do
  [ -z "$host" ] && continue
  ssh -n -o BatchMode=yes -o ConnectTimeout=5 \
    "$host" \
    'for u in $(cut -d: -f1 /etc/passwd); do
       crontab -l -u "$u" 2>/dev/null \
         | grep -v "^#" | sed "s/^/$u /"
     done; cat /etc/cron.d/* 2>/dev/null \
       | grep -v "^#"' \
    | sed "s/^/$host /"
done < "${1:?hosts file}"
