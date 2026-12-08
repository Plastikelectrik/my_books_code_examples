#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 06
# claude-ci-env.sh - source before headless runs
set -euo pipefail

# AWS Secrets Manager; adapt for Vault or GCP
ANTHROPIC_API_KEY="$(aws secretsmanager \
  get-secret-value \
  --secret-id platform/anthropic-api-key \
  --query SecretString --output text)"
export ANTHROPIC_API_KEY
