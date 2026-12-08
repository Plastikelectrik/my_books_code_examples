# Runbook: tracking-api 5xx rate high

Alert: TrackingApiHighErrorRate,
TrackingApiErrorBudgetFastBurn
Owner: platform | Dashboard: grafana/d/trk-api

## Context
tracking-api serves /v1/track for the web app
and carrier webhooks. It depends on rates-worker
(/quote, 1 s timeout) and Postgres (tracking-db).

## Diagnose
1. Which routes? (read-only)
   `logcli query '{app="tracking-api"} |= "500"'
   --since=30m --limit=200`
2. Recent deploys of tracking-api or rates-worker:
   `helm history tracking-api -n tracking`
3. Dependency health: rates-worker p95, DB conns.

## Decide
- Errors only on /quote paths -> rates-worker.
- All routes, DB errors in logs -> database.
- Started with a deploy -> roll back that deploy.

## Remediate
- [LOW] Roll back a release: /rollback-release
- [MEDIUM] Scale rates-worker: /scale-service
- [HIGH] DB failover: human only, see db-failover.md

## Verify
5xx ratio < 1% for 10 min on the dashboard.
