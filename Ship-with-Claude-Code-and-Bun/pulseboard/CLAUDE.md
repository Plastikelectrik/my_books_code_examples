# Pulseboard

Monitors websites and publishes a status page. The behavior is
defined in SPEC.md. If the code and SPEC.md disagree, ask.

## Commands

- Check everything: `bun run verify`. Work is finished only
  when it passes.
- One test file: `bun test ./test/engine.test.ts`
- Fix lint and format: `bun run fix`

## Decisions

- No runtime dependencies. Look for the function in Bun first:
  the docs are in node_modules/bun-types/docs.
- Times are integers in milliseconds, in UTC. Functions receive
  the current time as a parameter. They do not read the clock.
- All SQL lives in src/db/store.ts.
- The status page is public. It must never show a URL.

## Traps

- src/db/sql: never edit a migration that is already committed.
  Add a new one, and register it in src/db/open.ts.
- src/page/live.js runs in the browser without a build step.
  It cannot import anything.
- Tests must not use the network or wait for real time.
