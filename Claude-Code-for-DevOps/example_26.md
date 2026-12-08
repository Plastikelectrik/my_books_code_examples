---
description: Check TLS certificate expiry for our
  public endpoints and summarize risks.
allowed-tools: Bash(bash ${CLAUDE_SKILL_DIR}/*)
---

# Certificate expiry check

Endpoints:
```!
kubectl get ingress -A -o json \
  | jq -r '.items[].spec.rules[].host' | sort -u
```

Run `bash ${CLAUDE_SKILL_DIR}/check_certs.sh` with
the endpoint list on stdin. Then fill in
${CLAUDE_SKILL_DIR}/report-template.md: one row per
WARN or ERROR host, with the owning ingress and
namespace, and a recommended action.
