# <service-name>

<What the service does in one sentence. Owner.>

## Run and test
- Install: `<command>`
- Unit tests: `<command>`
- Local stack: `docker compose up <services>`
- Lint/format: `<command>`

## Architecture
- Entry point: <path>. Main modules: <list>.
- Depends on: <services, queues, databases>.
- Config via env vars, documented in <path>.

## Operations
- Chart: <path>; dashboards: <link>;
  runbook: <path>.
- SLO: <objective>; alerts in <path>.

## Rules
- Every new endpoint: metrics, tests, docs.
- Database migrations: <tool>, backward
  compatible, reviewed by <team>.
