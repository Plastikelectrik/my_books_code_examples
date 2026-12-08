#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 117
# ansible-preview.sh <inventory> <playbook> <limit>
set -euo pipefail

inv="${1:?}"; pb="${2:?}"; limit="${3:?}"
out="$(mktemp)"

ANSIBLE_NOCOLOR=1 ansible-playbook -i "$inv" "$pb" \
  --limit "$limit" --check --diff > "$out" 2>&1 \
  || true

grep -E '^(PLAY RECAP|.*: ok=)' "$out" | tail -n 30
claude -p "This is an Ansible --check --diff run. \
Group the changes by task, list hosts affected per \
task, highlight service restarts, package changes \
and config diffs that alter security settings." \
  --allowedTools "Read" --output-format text < "$out"
