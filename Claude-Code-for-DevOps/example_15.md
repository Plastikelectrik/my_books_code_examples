# lumen-platform

Platform repo for Lumen Freight: Python services,
Helm charts, Terraform and CI. Owned by the
platform team (#platform on Slack).

## Environments
- staging: AWS account 1111-staging, eu-west-1,
  EKS cluster `lumen-stg`, kube context `stg`
- production: AWS account 2222-prod, eu-west-1,
  EKS `lumen-prd`, context `prd`. Read-only for
  humans and agents outside the deploy pipeline.
- Terraform roots: infra/live/<env>/<stack>

## Golden commands
- Lint everything: `make lint`
- Unit tests: `make test SERVICE=<name>`
- Terraform: `make plan ENV=staging STACK=eks`
- Charts: `helm lint charts/<svc>` then
  `helm template charts/<svc> -f values-stg.yaml`

## Workflow
- Branch from main, open a PR, CI must pass.
- Production deploys only via deploy.yml with
  environment=production and a second approver.

## Hard rules
- Never run terraform apply or kubectl apply
  against production. Propose a PR instead.
- Never edit files under infra/live/prod/ without
  being asked explicitly in the current session.
- Never print or commit secrets. Secrets live in
  AWS Secrets Manager under platform/<svc>/.

## Conventions
- Every AWS resource has tags: team, service, env.
- Helm: one chart per service, values-<env>.yaml.
- Image tags are git SHAs, never `latest`.

## Gotchas
- rates-worker reads RATES_QUEUE_URL (not
  QUEUE_URL); keep both until v2 ships.
- The eks stack depends on network outputs; run
  plans for network first after VPC changes.
