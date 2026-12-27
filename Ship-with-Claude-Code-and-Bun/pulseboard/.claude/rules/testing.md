---
paths:
  - "test/**/*.ts"
---

# Tests

- Use an in-memory database, created in `beforeEach`.
- Start servers with `port: 0`, and stop them in `afterEach`.
- Test the API through HTTP, not by calling its functions.
- For every limit, test the value on each side of it.
- Never change an expected value to make a test pass. If you
  believe that the test is wrong, stop and explain why.
