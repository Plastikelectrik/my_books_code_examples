---
name: release
description: Publish a new version of Pulseboard.
argument-hint: "[major | minor | patch]"
disable-model-invocation: true
---

# Release

Kind of version: $0

Recent changes:

!`git log --oneline -20`

Pending changes in the folder:

!`git status --short`

1. If there are pending changes, stop and show them.
2. Run `bun run verify`. If it fails, stop.
3. Read the changes since the last tag. If any of them does not
   fit the kind of version, say so and wait.
4. Update the version in package.json, and add an entry to
   CHANGELOG.md, written for the people who use Pulseboard.
5. Show me the diff. Continue only after I accept it.
6. Commit as "Release vX.Y.Z", and create the tag. Do not push.
