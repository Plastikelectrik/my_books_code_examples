---
paths:
  - "src/page/**"
---

# Public page

- Every text from the database goes through `Bun.escapeHTML`.
- No inline scripts or styles: the security policy blocks them.
- Show the state in words, never only with color.
- The page must be useful without JavaScript.
