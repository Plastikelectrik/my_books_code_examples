---
description: Audit container images used across
  charts for latest tags, missing digests and
  outdated base images.
context: fork
agent: Explore
---

Scan charts/**/values*.yaml and k8s/**/*.yaml.
For every image reference report: file, image,
tag, and one of: OK, LATEST-TAG, NO-TAG,
NO-DIGEST. Return a Markdown table sorted by
severity, then a 3-line summary. Do not include
files without findings.
