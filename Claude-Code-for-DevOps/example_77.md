---
description: Review the current branch's changes
  against Lumen Freight infrastructure standards.
  Use for PR reviews and pre-push checks.
allowed-tools: Read, Glob, Grep,
  Bash(git diff *), Bash(git log *),
  Bash(helm template *), Bash(terraform show *)
---

# Infrastructure PR review

Changed files:
!`git diff --stat origin/main...HEAD`

Review ONLY these changes. For each finding give:
severity, file:line, what is wrong, why it
matters here, and a concrete fix.

## BLOCKER (must fix before merge)
- Secrets, tokens or private keys in any file
- Destroy/replace of stateful resources (RDS,
  EBS, S3 with data) without a migration note
- IAM wildcards on Action or Resource
- Public exposure: 0.0.0.0/0 ingress, public
  buckets, LoadBalancer without allowlist
- Selector label changes on existing workloads

## MAJOR
- Missing requests/limits or probes
- Unpinned images, providers or actions
- Missing required tags (team, service, env)
- CI steps with write tokens on untrusted input

## MINOR
- Naming, formatting, docs, variable types

Do not report style issues a formatter fixes.
If there are no findings, say so in one line.
