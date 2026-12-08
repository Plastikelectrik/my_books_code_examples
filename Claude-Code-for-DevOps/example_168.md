---
paths:
  - "services/**/*.py"
---

# Python service rules
- Type hints on public functions; mypy clean.
- Config from env vars via the settings module,
  never os.environ scattered in code.
- Structured JSON logging with trace_id.
- Tests next to code in tests/; pytest -q must
  pass before finishing.
