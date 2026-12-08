---
paths:
  - "infra/**/*.tf"
  - "infra/**/*.tfvars"
---

# Terraform rules

- Run `terraform fmt -recursive` and
  `terraform validate` after every change.
- Pin provider versions with `~>` in versions.tf.
- New modules live in infra/modules/<name> with
  main.tf, variables.tf, outputs.tf, README.md.
- Every variable has a description and a type.
- Use `for_each` over `count` for named resources.
- Never hardcode account IDs; use
  data.aws_caller_identity.
- After changing a module, run `make plan` for
  every stack that uses it and summarize changes.
