#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 07
# claude-bedrock.sh - start Claude Code on Bedrock
set -euo pipefail

export AWS_PROFILE="platform-sso"
export AWS_REGION="us-east-1"
export CLAUDE_CODE_USE_BEDROCK=1

aws sts get-caller-identity >/dev/null || {
  aws sso login --profile "$AWS_PROFILE"
}
exec claude "$@"
