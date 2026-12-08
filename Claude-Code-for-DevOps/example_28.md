---
description: Scale a service's deployment replicas
  in staging after review.
argument-hint: "<service> <replicas>"
disable-model-invocation: true
---

# Scale $0 to $1 replicas (staging only)

1. Confirm the current context is `stg`; if not,
   stop and say so.
2. Show current replicas, HPA min/max, and the
   last 1h CPU from `kubectl top pods`.
3. If an HPA exists, propose changing its min
   instead of the deployment, and stop for my
   confirmation.
4. After I confirm, run the change, then wait
   for rollout with `kubectl rollout status`.
5. Report before/after and how to revert.
