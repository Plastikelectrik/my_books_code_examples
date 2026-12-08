---
paths:
  - "**/Dockerfile*"
  - "**/compose*.yaml"
---

# Container standards
- Multi-stage builds; runtime stage has no
  compilers or package managers when possible.
- Base images: slim or distroless, pinned by
  digest; registry.lumen.io mirrors only.
- Run as a non-root numeric UID (>= 10000).
- Exec-form ENTRYPOINT/CMD; HEALTHCHECK for
  long-running services.
- No secrets in ARG, ENV or COPY; use build
  secrets (--mount=type=secret) if needed.
- Verify with scripts/container-check.sh.
