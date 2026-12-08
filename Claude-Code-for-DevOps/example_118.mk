# Book: Claude Code for DevOps — Example 118
.DEFAULT_GOAL := help
ENV ?= staging
STACK ?= eks

help: ## List targets
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) \
	  | awk -F':.*## ' '{printf "%-12s %s\n",$$1,$$2}'

lint: ## Lint shell, YAML, Terraform, Ansible
	shellcheck -S warning scripts/*.sh
	yamllint -s .
	terraform fmt -check -recursive infra/
	ansible-lint

plan: ## Terraform plan: make plan ENV=x STACK=y
	terraform -chdir=infra/live/$(ENV)/$(STACK) \
	  plan -input=false -out=tfplan

test: ## Run unit tests: make test SERVICE=name
	pytest -q services/$(SERVICE)/tests
