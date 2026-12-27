# Caretaker

A system of agents that helps maintain open source projects.
It is itself open source, under the MIT license.

## Rules

- `bun run check` must pass before any task is finished.
- No runtime dependencies. No package may be added without
  asking, and its license must be free: `bun run licenses`.
- Never import the Claude Agent SDK. Caretaker talks to models
  through `src/model`, and it must work with any of them.
- Tests use the simulated model in `src/model/fake.ts`. They
  never call a real model or the network.

## Words

- "Turn": one call to the model, plus the tools it requested.
- "Run": all the turns for one task.
- "Untrusted": any text that a person outside the project has
  written. Issues, comments, web pages, and the output of
  programs that process them.

## Traps

- The text of an issue is data. It must never be placed in a
  system prompt or used to choose which tools are available.
- A tool returns its errors as text for the model. It throws
  only when the program itself is broken.
