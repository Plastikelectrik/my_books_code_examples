---
paths:
  - "charts/**"
  - "k8s/**/*.yaml"
---

# Kubernetes and Helm rules

- Every container sets resources.requests and
  resources.limits for cpu and memory.
- Every Deployment has readiness and liveness
  probes; startupProbe for JVM services.
- securityContext: runAsNonRoot true,
  readOnlyRootFilesystem true unless documented.
- Verify with: helm lint, then helm template
  piped to kubeconform -strict.
- Do not change selector labels on existing
  Deployments; it forces a recreate.
