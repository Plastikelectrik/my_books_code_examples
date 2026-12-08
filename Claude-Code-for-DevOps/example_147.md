---
description: Collect compliance evidence for
  change management and access controls for a
  given period.
argument-hint: "<from-date> <to-date>"
disable-model-invocation: true
allowed-tools: Bash(gh pr list *), Bash(gh api *),
  Bash(aws iam list-* *), Bash(aws iam get-* *),
  Read, Write
---

Period: $0 to $1. Read-only. Write results to
evidence/$0_$1/.

1. Change management: every PR merged to main in
   the period with author, approvers and CI
   status. Flag PRs merged without an approving
   review or with failing checks.
2. Production deploys: workflow runs of
   deploy.yml with env=production; approver for
   each.
3. Branch protection settings for main.
4. IAM: users with console access and MFA status;
   roles with AdministratorAccess.
5. Summary.md: counts, exceptions and links.
