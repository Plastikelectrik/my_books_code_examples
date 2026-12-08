# <monorepo-name>

Layout:
- services/<name>/   one folder per service,
  each with its own CLAUDE.md
- infra/             Terraform (see infra/CLAUDE.md)
- charts/            Helm charts
- platform/          shared libraries and tooling

Work only inside the component the task is about.
Run the component's own golden commands from its
CLAUDE.md. Cross-component changes need a short
plan first.

Shared standards: @docs/engineering-standards.md
Decisions: @docs/adr/index.md
