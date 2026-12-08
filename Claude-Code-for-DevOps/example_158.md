---
description: Scaffold a new service with code,
  container, chart, observability and runbook.
argument-hint: "<name> <port> <owner-team>"
disable-model-invocation: true
---

Create service $0 (port $1, owner $2) by copying
the patterns of services/tracking-api, not by
inventing new ones:

1. services/$0: FastAPI skeleton, /healthz,
   /ready, OpenTelemetry, tests, Dockerfile per
   .claude/rules/containers.md.
2. charts/$0 from charts/_template, values for
   stg and prd, HPA, PDB, NetworkPolicy.
3. observability/: recording rules, error and
   latency alerts with promtool tests, SLO
   99.9%, dashboard from the Jsonnet template.
4. docs/runbooks/$0.md from the runbook format.
5. CODEOWNERS entry for @lumen/$2; CI matrix
   entry in ci.yml.
6. Verify: make lint, make test SERVICE=$0,
   scripts/chart-check.sh, promtool test rules,
   scripts/container-check.sh $0.

Stop after verification and list what needs a
human decision (e.g. printer network access).
