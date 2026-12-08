---
description: Draft release notes for the next
  production deploy of a service.
argument-hint: "<service>"
disable-model-invocation: true
allowed-tools: Bash(git log *), Bash(git describe *)
---

# Release notes for $0

## Last production release
!`git describe --tags --match "$0-v*" --abbrev=0`

## Recent commits touching $0
!`git log --oneline -30 -- services/$0 charts/$0`

## Instructions
Use only commits newer than the last release tag.
Write release notes for $0 with sections:
Highlights, Fixes, Operational changes (config,
env vars, migrations), Risk and rollback.
Mention every new env var and migration explicitly.
Keep it under 250 words.
