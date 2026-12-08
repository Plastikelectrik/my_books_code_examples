#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 112
# Delete local backups older than N days, then
# upload new ones to S3. Dry-run unless --apply.
set -euo pipefail

log() { printf '%s %s\n' "$(date -u +%FT%TZ)" \
  "$*" >&2; }
apply=0
[ "${1:-}" = "--apply" ] && { apply=1; shift; }
dir="${1:?backup dir}"; days="${2:?days}"
bucket="s3://lumen-backups/$(hostname -s)/"

[[ "$days" =~ ^[0-9]+$ ]] || {
  log "days must be a number"; exit 2; }
case "$(realpath "$dir")" in
  /var/backups/*) ;;
  *) log "refusing dir outside /var/backups"
     exit 2 ;;
esac

find "$dir" -maxdepth 1 -type f -name '*.tar.gz' \
  -mtime +"$days" -print0 |
while IFS= read -r -d '' f; do
  if [ "$apply" -eq 1 ]; then
    rm -f -- "$f"; log "deleted $f"
  else
    log "would delete $f"
  fi
done

dry=(); [ "$apply" -eq 1 ] || dry=(--dryrun)
aws s3 sync "${dry[@]}" "$dir" "$bucket" \
  --exclude '*' --include '*.tar.gz'
