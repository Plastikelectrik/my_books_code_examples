---
paths:
  - "observability/**"
---

# Observability rules
- Prometheus: always use a range and an
  aggregation; prefer recording rules for queries
  used in alerts and dashboards.
- Never return more than 20 series; use topk.
- Loki: always set a time range and `| limit`.
- Alerts, dashboards and SLOs live as code in
  observability/; change them via PRs only.
- Validate rules with `promtool check rules` and
  test them with `promtool test rules`.
