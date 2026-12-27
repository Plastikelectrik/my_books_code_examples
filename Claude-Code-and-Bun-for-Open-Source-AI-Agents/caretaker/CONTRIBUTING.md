# Contributing

1. For anything larger than a correction, open an issue first.
2. `bun run check` must pass. If you change a prompt or a tool,
   include the results of the evaluations before and after.
3. For each new capability of an agent, add a test that begins
   with "it cannot", and a mutant in tools/mutate.ts.
4. The rules of the code are in CLAUDE.md. They are for people
   and for agents.

## If you use an agent to write

You are welcome. Say so in the proposal. You are the author:
you have read every line, you can explain it, and you will
answer the questions. We close what nobody has read.

Do not send texts or code whose license you do not know. By
contributing, you accept that it is published under the MIT
license.
