---
description: Start an incident investigation:
  notes file, timeline and first read-only checks.
argument-hint: "<short-name> <service> <symptom>"
disable-model-invocation: true
allowed-tools: Bash(kubectl get *),
  Bash(kubectl describe *), Bash(kubectl logs *),
  Bash(helm history *), Read, Write, Edit
---

# Incident: $0

Now (UTC): !`date -u +%FT%TZ`
Context: !`kubectl config current-context`

1. Create notes/incidents/$(date)-$0.md from
   ${CLAUDE_SKILL_DIR}/template.md.
2. Record the reported symptom for $1: "$2".
3. Read-only snapshot of $1: rollout status, pod
   restarts, last 20 events, helm history.
4. Query error rate and latency for $1 over 2h
   (Grafana MCP) and find the start time.
5. List deploys and config changes in the 6h
   before the start time.
6. Append findings to the timeline with UTC
   timestamps. Propose up to 3 hypotheses,
   ranked, each with a test that would confirm
   or rule it out.

Never change anything. Ask before any command
outside the allowed list.
