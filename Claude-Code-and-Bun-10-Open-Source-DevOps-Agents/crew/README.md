# Crew

Ten DevOps agents for Claude Code and Bun. It is the project of the book
*Claude Code and Bun: 10 Open Source DevOps Agents*, by Oscar Gomez.

To stop it: `sudo systemctl stop crew`

## What it needs

- Linux, Bun 1.5, and Git. Depending on the agent: OpenTofu or Terraform,
  hadolint, kubectl, or a container engine.
- **Claude Code, which is not included and is not open source.** It is a
  commercial product of Anthropic with its own terms.
- Seven of the ten agents can work without it, with a free model on your
  machine: `CREW_ENGINE=local CREW_MODEL=name`.

You can try everything without a model: the examples and the tests use a
stand-in.

    bun install
    bun test

## What it can do without asking

Read, explain, and propose. The keeper creates branches with the prefix
`keeper/`. Publishing a version, applying a plan, and executing a runbook
need the approval of a person, for that exact content, once.

## License

MIT. This project is independent, and is not affiliated with Anthropic.
