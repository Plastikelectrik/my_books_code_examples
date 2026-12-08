---
paths:
  - "infra/**"
---

# Terraform safety
- Never apply, import via CLI, or edit state.
  Use moved and import blocks; prove with a plan.
- After every change: fmt, validate, tflint,
  then plan the affected stacks.
- A change is done when the plan shows exactly
  the intended actions and nothing else.
- Call out every destroy, replace, IAM, network,
  KMS, DNS or database change explicitly.
- Production stacks: plan only in CI.
