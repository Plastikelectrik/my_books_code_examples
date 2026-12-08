#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 110
# template.sh - describe what this script does
set -euo pipefail

usage() {
  cat >&2 <<EOF
Usage: ${0##*/} [--dry-run|--apply] <target>
EOF
  exit 2
}

log() { printf '%s %s\n' "$(date -u +%FT%TZ)" \
  "$*" >&2; }

DRY_RUN=1
[ -t 1 ] || DRY_RUN=0      # non-interactive: apply
case "${1:-}" in
  --dry-run) DRY_RUN=1; shift ;;
  --apply)   DRY_RUN=0; shift ;;
esac
target="${1:-}"; [ -n "$target" ] || usage

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

run() {
  if [ "$DRY_RUN" -eq 1 ]; then
    log "DRY-RUN: $*"
  else
    log "RUN: $*"; "$@"
  fi
}

log "target=$target dry_run=$DRY_RUN"
run echo "doing work on $target"
