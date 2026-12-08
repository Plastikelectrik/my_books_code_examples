---
description: Coordinate the response to a leaked
  credential found in code, logs or a ticket.
argument-hint: "<credential type> <location>"
disable-model-invocation: true
allowed-tools: Read, Grep, Bash(git log *)
---

Leaked: $0 at $1. Do not print the secret.

Order matters:
1. ROTATE FIRST. Identify the system that issued
   it and give me the exact rotation steps; I run
   them. Removing it from git does not help until
   it is rotated.
2. Find every consumer of the credential (env
   vars, ExternalSecrets, CI secrets) so rotation
   does not break production.
3. Check access logs for use since the leak date
   (give me the queries for CloudTrail or the
   provider's audit log).
4. Then clean up: remove from the working tree,
   open a PR; history rewrite only if required
   by policy (ask security).
5. Draft the security ticket and a short note for
   the postmortem.
