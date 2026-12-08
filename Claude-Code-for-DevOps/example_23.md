---
description: Investigate Kubernetes pods stuck in
  Pending. Use when a pod is Pending, unschedulable,
  or a deploy waits for pods that never start.
argument-hint: "<namespace> [pod-name]"
allowed-tools: Bash(kubectl get *),
  Bash(kubectl describe *), Bash(kubectl top *)
---

# Pending pod triage

Namespace: $0
Pod (optional): $1

Work read-only. Never delete or edit resources.

1. List Pending pods in the namespace with age.
2. For the given pod (or the oldest Pending one),
   run `kubectl describe pod` and read the Events.
3. Classify the cause:
   - Insufficient cpu/memory: compare requests
     with `kubectl top nodes` and allocatable.
   - Taints/tolerations or nodeSelector/affinity
     mismatch: show the taints of candidate nodes.
   - Unbound PVC: check the PVC and StorageClass.
   - Quota: check ResourceQuota in the namespace.
   - Image pull is NOT a Pending cause; say so.
4. Report: cause, evidence (max 10 lines), and
   the smallest safe fix as a proposed change.
