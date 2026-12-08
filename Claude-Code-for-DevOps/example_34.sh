#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 34
# test-guard.sh - feed sample commands to guard.py
set -uo pipefail
hook=".claude/hooks/guard.py"

check() {  # expected-exit command...
  want="$1"; shift
  jq -n --arg c "$*" \
    '{tool_name:"Bash",tool_input:{command:$c}}' \
    | "$hook" 2>/dev/null
  got=$?
  [ "$got" -eq "$want" ] && r=PASS || r=FAIL
  echo "$r ($got) $*"
}

check 0 kubectl get pods -n payments
check 2 kubectl --context prd-eu delete pod x
check 2 terraform destroy -target=module.db
check 2 git push --force origin main
check 0 terraform plan -out=tfplan
