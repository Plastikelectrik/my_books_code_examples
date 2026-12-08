---
paths:
  - ".github/workflows/**"
---

# GitHub Actions rules
- Declare minimal `permissions:` per job.
- Pin third-party actions to a full SHA with the
  tag in a comment.
- Never interpolate ${{ github.event.* }} text
  into `run:`; pass it through env variables.
- Prefer OIDC to long-lived cloud secrets.
- Set `timeout-minutes` and `concurrency`.
- Validate with `actionlint`.
