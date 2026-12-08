---
paths:
  - "**/migrations/**"
---

# Migration rules
- Backward compatible: add, backfill, switch,
  then remove in a later release.
- No table locks on large tables: create indexes
  concurrently.
- Each migration has a tested down step or a
  documented reason why not.
