# <repo-name>

<One or two sentences: what this repo manages and
who owns it (team, channel).>

## Environments
- <env>: account <id>, region <r>, cluster <c>,
  kube context <ctx>, Terraform root <path>
- production: <details>. Read-only for agents.

## Golden commands
- Lint: `<command>`
- Validate/test: `<command>`
- Plan: `<command with ENV/STACK variables>`
- Render charts: `<command>`

## Workflow
- Branch, PR, CI must pass, <n> approvals.
- Applies and deploys only via <pipeline>.

## Hard rules
- Never apply/destroy/import from a session.
- Never edit <protected paths> unless asked
  explicitly in the current session.
- Secrets live in <secret manager>; never print
  or commit them.

## Conventions
- Tags/labels: <required keys>.
- Module/chart layout: <short description>.
- Naming: <pattern>.

## Gotchas
- <Surprising fact 1 and why it matters>.
- <Surprising fact 2>.
