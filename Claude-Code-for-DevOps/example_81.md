---
description: Full multi-domain review of a branch.
  Use for large or cross-cutting infrastructure PRs.
disable-model-invocation: true
---

Changed paths:
!`git diff --name-only origin/main...HEAD`

Delegate in parallel, only to relevant specialists:
- charts/ or k8s/ changed: k8s-reviewer
- infra/ changed: tf-plan-analyst (staging plans)
- .github/ or IAM files changed: security-reviewer

Merge their findings into one table sorted by
severity. Remove duplicates. Add a final section
"Questions for the author" with at most 3 items
that need human judgment.
