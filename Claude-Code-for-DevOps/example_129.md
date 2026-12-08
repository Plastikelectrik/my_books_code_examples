---
description: Roll back a service to its previous
  production release through the deploy pipeline.
argument-hint: "<service>"
disable-model-invocation: true
allowed-tools: Bash(gh run list *),
  Bash(gh release list *), Read
---

# Roll back $0 (production)

1. Find the current and previous release tags
   for $0 and the image SHA of each.
2. Show what changed between them (commits,
   values diff). State clearly what the rollback
   will undo.
3. Print the exact command:
   gh workflow run deploy.yml -f service=$0
     -f env=production -f ref=<previous-tag>
   and STOP. Wait for the incident commander's
   explicit "approved" in this session.
4. After approval, run it (this will prompt for
   permission), then watch the run with
   `gh run watch` and report the result.
5. Record the action and approver in the notes.
