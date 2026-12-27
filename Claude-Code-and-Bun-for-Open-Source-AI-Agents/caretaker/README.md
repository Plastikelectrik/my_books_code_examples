# Caretaker

A team of agents that helps to maintain an open source project.
It reads new issues, reproduces the bugs with a test, proposes a
correction, and waits for a person to approve it.

It is the project of the book *Claude Code and Bun for Open
Source AI Agents*, by Oscar Gomez. It is an example for learning:
try it first with a project that does not matter.

## See it in one minute

You need Linux, Bun 1.5, Git, and bubblewrap. No model is needed:

    bun install
    bun run demo

## Use it

1. Copy `.env.example` to `.env`, and fill it in.
2. In your project, create a webhook for issues that points to
   `/webhook`, with the same secret.
3. `bun start`, and open the page to approve.

## What you must know before you connect it

- **What it sends.** The text of the issues and parts of the code
  go to the model that you configure. With a local one, nothing
  leaves your computer.
- **What it does without asking.** It asks for missing data with
  a fixed text. Everything else waits for a person.
- **How to stop it.** `touch data/PAUSE`.

## License

MIT. Caretaker works completely with free models. Optionally it
can use Claude or Claude Code, which are commercial products of
Anthropic with their own terms. This project is independent, and
is not affiliated with Anthropic.
