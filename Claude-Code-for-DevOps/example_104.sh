#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 104
# plan-facts.sh <planfile> - facts from a plan
set -euo pipefail

plan="${1:?plan file}"
terraform show -json "$plan" > plan.json

echo "== actions =="
jq -r '[.resource_changes[]
        | .change.actions | join("+")]
       | group_by(.) | map("\(.[0]): \(length)")
       | .[]' plan.json

echo "== destroy or replace =="
jq -r '.resource_changes[]
  | select(.change.actions | index("delete"))
  | "\(.change.actions | join("+")) \(.address)"' \
  plan.json

echo "== sensitive types touched =="
re='iam_|security_group|kms|route53|db_instance'
jq -r --arg re "$re" '.resource_changes[]
  | select(.change.actions != ["no-op"])
  | select(.type | test($re))
  | "\(.change.actions | join("+")) \(.address)"' \
  plan.json
