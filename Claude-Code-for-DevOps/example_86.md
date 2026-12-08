---
description: Triage container vulnerability scan
  results for a service image and recommend
  actions. Use when asked about CVEs or trivy
  results.
argument-hint: "<image-ref>"
allowed-tools: Bash(trivy image *), Read, Grep
---

Scan $0 with:
`trivy image --format json --severity HIGH,CRITICAL $0`

For each finding decide one action:
- UPGRADE: a fixed version exists; name the
  package, current and fixed version, and the file
  to change (Dockerfile, requirements, lockfile).
- REBASE: fixed in a newer base image tag.
- NOT-REACHABLE: the package is present but not
  used at runtime (e.g. build tools in runtime
  image); recommend removing it from the image.
- ACCEPT: no fix available; note it for review.

Output a table grouped by action, then the 3
changes that remove the most findings.
Check requirements files before claiming a Python
package is unused.
