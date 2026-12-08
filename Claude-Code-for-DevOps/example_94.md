---
description: Systematic read-only triage of a
  Kubernetes workload problem (crashes, pending,
  503s, stuck rollouts, timeouts).
argument-hint: "<namespace> <workload>"
allowed-tools: Bash(kubectl get *),
  Bash(kubectl describe *), Bash(kubectl logs *),
  Bash(kubectl top *), Bash(kubectl rollout status *),
  Bash(helm history *), Bash(helm get *)
---

# Triage $1 in namespace $0

Context: !`kubectl config current-context`

1. Snapshot: deployment/statefulset status,
   pods with restarts and age, last 15 events.
2. Classify the symptom using the patterns table
   in ${CLAUDE_SKILL_DIR}/patterns.md.
3. Follow the ownership chain one level up and
   down (Ingress > Service > Endpoints > Pods >
   ReplicaSet > Deployment).
4. Compare live spec with `helm get values` and
   the chart in charts/$1; note any drift.
5. Bounded logs only: --tail=100 or --since=15m.

Report: symptom, root cause, evidence (commands
and key lines), proposed fix (as a chart diff),
and how to verify after deploy.
