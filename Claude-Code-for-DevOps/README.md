# Book example files

**Claude Code for DevOps**

Each file is named after the numbered example in the book.

| Example | File | Chapter/section |
|---|---|---|
| 01 Start an interactive session in a repository | `example_01.sh` | Chapter 1. Why AI Agents Change DevOps |
| 02 Ask the same question in headless mode | `example_02.sh` | Chapter 1. Why AI Agents Change DevOps |
| 03 Install Claude Code with the native installer | `example_03.sh` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 04 Pin the release channel and a minimum version | `example_04.json` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 05 Collect diagnostics for a support ticket | `example_05.sh` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 06 Load an API key from a secret manager | `example_06.sh` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 07 Use Claude through Amazon Bedrock with SSO | `example_07.sh` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 08 User settings baseline for ops work | `example_08.json` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 09 Shared .claude/settings.json for lumen-platform | `example_09.json` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 10 A container image with Claude Code and ops tools | `example_10.Dockerfile` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 11 Run the containerized agent on one repository | `example_11.sh` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 12 A status line that shows cluster and AWS profile | `example_12.sh` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 13 Check the installed version against a required minimum | `example_13.sh` | Chapter 2. Installing and Configuring Claude Code for Ops |
| 14 Read-only triage commands an agent typically runs | `example_14.sh` | Chapter 3. How Claude Code Works |
| 15 CLAUDE.md for the lumen-platform repository | `example_15.md` | Chapter 4. CLAUDE.md and Project Memory |
| 16 Importing supporting documents | `example_16.md` | Chapter 4. CLAUDE.md and Project Memory |
| 17 .claude/rules/terraform.md | `example_17.md` | Chapter 4. CLAUDE.md and Project Memory |
| 18 .claude/rules/kubernetes.md | `example_18.md` | Chapter 4. CLAUDE.md and Project Memory |
| 19 CLAUDE.local.md (not committed) | `example_19.md` | Chapter 4. CLAUDE.md and Project Memory |
| 20 Managed policy CLAUDE.md for the organization | `example_20.md` | Chapter 4. CLAUDE.md and Project Memory |
| 21 Report the size of memory files in a repository | `example_21.sh` | Chapter 4. CLAUDE.md and Project Memory |
| 22 Smoke-test project memory in CI | `example_22.sh` | Chapter 4. CLAUDE.md and Project Memory |
| 23 .claude/skills/pending-pod/SKILL.md | `example_23.md` | Chapter 5. Slash Commands, Skills and Plugins |
| 24 .claude/skills/release-notes/SKILL.md | `example_24.md` | Chapter 5. Slash Commands, Skills and Plugins |
| 25 check_certs.sh: list TLS certificate expiry dates | `example_25.sh` | Chapter 5. Slash Commands, Skills and Plugins |
| 26 .claude/skills/cert-check/SKILL.md | `example_26.md` | Chapter 5. Slash Commands, Skills and Plugins |
| 27 .claude/skills/image-audit/SKILL.md | `example_27.md` | Chapter 5. Slash Commands, Skills and Plugins |
| 28 .claude/skills/scale-service/SKILL.md | `example_28.md` | Chapter 5. Slash Commands, Skills and Plugins |
| 29 .claude-plugin/plugin.json | `example_29.json` | Chapter 5. Slash Commands, Skills and Plugins |
| 30 Run a skill headlessly and check its output | `example_30.sh` | Chapter 5. Slash Commands, Skills and Plugins |
| 31 Hook configuration structure | `example_31.json` | Chapter 6. Hooks |
| 32 A PreToolUse decision returned as JSON | `example_32.json` | Chapter 6. Hooks |
| 33 .claude/hooks/guard.py: block destructive commands | `example_33.py` | Chapter 6. Hooks |
| 34 Unit-test the guard hook with fake events | `example_34.sh` | Chapter 6. Hooks |
| 35 .claude/hooks/paths.sh | `example_35.sh` | Chapter 6. Hooks |
| 36 .claude/hooks/checks.sh | `example_36.sh` | Chapter 6. Hooks |
| 37 Register the edit hooks in .claude/settings.json | `example_37.json` | Chapter 6. Hooks |
| 38 .claude/hooks/context.sh | `example_38.sh` | Chapter 6. Hooks |
| 39 .claude/hooks/audit.py: JSON lines audit log | `example_39.py` | Chapter 6. Hooks |
| 40 .claude/hooks/done.sh | `example_40.sh` | Chapter 6. Hooks |
| 41 .claude/hooks/notify.sh | `example_41.sh` | Chapter 6. Hooks |
| 42 Sandbox settings for an infrastructure repository | `example_42.json` | Chapter 6. Hooks |
| 43 .claude/agents/k8s-reviewer.md | `example_43.md` | Chapter 7. Subagents |
| 44 .claude/agents/tf-plan-analyst.md | `example_44.md` | Chapter 7. Subagents |
| 45 .claude/agents/log-investigator.md | `example_45.md` | Chapter 7. Subagents |
| 46 .claude/agents/provider-upgrader.md | `example_46.md` | Chapter 7. Subagents |
| 47 .claude/agents/staging-operator.md | `example_47.md` | Chapter 7. Subagents |
| 48 Run a one-off reviewer defined on the command line | `example_48.sh` | Chapter 7. Subagents |
| 49 Add remote MCP servers over HTTP | `example_49.sh` | Chapter 8. MCP: Connecting Claude to Your Systems |
| 50 Add a local stdio MCP server | `example_50.sh` | Chapter 8. MCP: Connecting Claude to Your Systems |
| 51 Inspect and manage configured servers | `example_51.sh` | Chapter 8. MCP: Connecting Claude to Your Systems |
| 52 .mcp.json for the lumen-platform repository | `example_52.json` | Chapter 8. MCP: Connecting Claude to Your Systems |
| 53 Permission rules for MCP tools | `example_53.json` | Chapter 8. MCP: Connecting Claude to Your Systems |
| 54 tools/platform_mcp/server.py | `example_54.py` | Chapter 8. MCP: Connecting Claude to Your Systems |
| 55 Register the platform server for the team | `example_55.sh` | Chapter 8. MCP: Connecting Claude to Your Systems |
| 56 Use a specific MCP configuration in CI | `example_56.sh` | Chapter 8. MCP: Connecting Claude to Your Systems |
| 57 Pipe a build log into Claude for a root cause | `example_57.sh` | Chapter 9. Headless Mode and the Agent SDK |
| 58 A reproducible CI invocation in bare mode | `example_58.sh` | Chapter 9. Headless Mode and the Agent SDK |
| 59 Classify a failed job into a fixed schema | `example_59.sh` | Chapter 9. Headless Mode and the Agent SDK |
| 60 Fail fast when a required MCP server is missing | `example_60.sh` | Chapter 9. Headless Mode and the Agent SDK |
| 61 Continue a headless conversation across steps | `example_61.sh` | Chapter 9. Headless Mode and the Agent SDK |
| 62 A Kubernetes CronJob that runs a daily health review | `example_62.yaml` | Chapter 9. Headless Mode and the Agent SDK |
| 63 sdk_triage.py: run a read-only triage task | `example_63.py` | Chapter 9. Headless Mode and the Agent SDK |
| 64 sdk_tools.py: an in-process tool for on-call lookup | `example_64.py` | Chapter 9. Headless Mode and the Agent SDK |
| 65 Golden-case test for the failure classifier | `example_65.sh` | Chapter 9. Headless Mode and the Agent SDK |
| 66 triage.ts: a read-only triage task in TypeScript | `example_66.ts` | Chapter 9. Headless Mode and the Agent SDK |
| 67 .github/workflows/claude.yml: respond to @claude | `example_67.yaml` | Chapter 10. CI/CD with Claude Code |
| 68 .github/workflows/explain-failure.yml | `example_68.yaml` | Chapter 10. CI/CD with Claude Code |
| 69 .github/workflows/nightly-audit.yml | `example_69.yaml` | Chapter 10. CI/CD with Claude Code |
| 70 .github/ISSUE_TEMPLATE/infra-change.md | `example_70.md` | Chapter 10. CI/CD with Claude Code |
| 71 ci/claude/settings.json | `example_71.json` | Chapter 10. CI/CD with Claude Code |
| 72 Claude Code action on Amazon Bedrock with OIDC | `example_72.yaml` | Chapter 10. CI/CD with Claude Code |
| 73 .gitlab-ci.yml: a Claude job for merge requests | `example_73.yaml` | Chapter 10. CI/CD with Claude Code |
| 74 GitLab job using Amazon Bedrock through OIDC | `example_74.yaml` | Chapter 10. CI/CD with Claude Code |
| 75 Jenkinsfile stage that explains a failed build | `example_75.txt` | Chapter 10. CI/CD with Claude Code |
| 76 Calling a central reusable workflow | `example_76.yaml` | Chapter 10. CI/CD with Claude Code |
| 77 .claude/skills/pr-review/SKILL.md | `example_77.md` | Chapter 11. Automated PR and Code Review |
| 78 .githooks/pre-push: block BLOCKER findings | `example_78.sh` | Chapter 11. Automated PR and Code Review |
| 79 .github/workflows/pr-review.yml | `example_79.yaml` | Chapter 11. Automated PR and Code Review |
| 80 Gate merges on structured review output | `example_80.yaml` | Chapter 11. Automated PR and Code Review |
| 81 .claude/skills/full-review/SKILL.md | `example_81.md` | Chapter 11. Automated PR and Code Review |
| 82 Compare rendered manifests before and after a change | `example_82.sh` | Chapter 11. Automated PR and Code Review |
| 83 services/tracking-api/Dockerfile (before) | `example_83.Dockerfile` | Chapter 12. Docker and Container Hardening |
| 84 services/tracking-api/Dockerfile (after) | `example_84.Dockerfile` | Chapter 12. Docker and Container Hardening |
| 85 scripts/container-check.sh: build, lint, scan | `example_85.sh` | Chapter 12. Docker and Container Hardening |
| 86 .claude/skills/cve-triage/SKILL.md | `example_86.md` | Chapter 12. Docker and Container Hardening |
| 87 Capture a reproducible build failure for analysis | `example_87.sh` | Chapter 12. Docker and Container Hardening |
| 88 Build and push a multi-arch image with buildx | `example_88.sh` | Chapter 12. Docker and Container Hardening |
| 89 compose.yaml for local tracking-api development | `example_89.yaml` | Chapter 12. Docker and Container Hardening |
| 90 Find images whose SBOM contains a package | `example_90.sh` | Chapter 12. Docker and Container Hardening |
| 91 .claude/rules/containers.md | `example_91.md` | Chapter 12. Docker and Container Hardening |
| 92 Attribute image size to layers | `example_92.sh` | Chapter 12. Docker and Container Hardening |
| 93 k8s/rbac/agent-readonly.yaml | `example_93.yaml` | Chapter 13. Kubernetes |
| 94 .claude/skills/k8s-triage/SKILL.md | `example_94.md` | Chapter 13. Kubernetes |
| 95 scripts/chart-check.sh: lint, render, validate | `example_95.sh` | Chapter 13. Kubernetes |
| 96 Explain a pending Helm upgrade | `example_96.sh` | Chapter 13. Kubernetes |
| 97 Find deprecated APIs before an upgrade | `example_97.sh` | Chapter 13. Kubernetes |
| 98 A read-only fleet inventory across contexts | `example_98.sh` | Chapter 13. Kubernetes |
| 99 charts/tracking-api/tests/invariants_test.yaml | `example_99.yaml` | Chapter 13. Kubernetes |
| 100 Terraform-specific permission rules | `example_100.json` | Chapter 14. Terraform and Infrastructure as Code |
| 101 infra/modules/sqs-queue/variables.tf (excerpt) | `example_101.tf` | Chapter 14. Terraform and Infrastructure as Code |
| 102 moved blocks generated for the refactor | `example_102.tf` | Chapter 14. Terraform and Infrastructure as Code |
| 103 An import block for an existing security group | `example_103.tf` | Chapter 14. Terraform and Infrastructure as Code |
| 104 scripts/plan-facts.sh: deterministic plan summary | `example_104.sh` | Chapter 14. Terraform and Infrastructure as Code |
| 105 .github/workflows/plan-review.yml (core steps) | `example_105.yaml` | Chapter 14. Terraform and Infrastructure as Code |
| 106 scripts/drift-scan.sh: plan every stack for drift | `example_106.sh` | Chapter 14. Terraform and Infrastructure as Code |
| 107 .claude/rules/terraform-safety.md | `example_107.md` | Chapter 14. Terraform and Infrastructure as Code |
| 108 Find every caller of a module and its version | `example_108.sh` | Chapter 14. Terraform and Infrastructure as Code |
| 109 .claude/rules/bash.md | `example_109.md` | Chapter 15. Ansible and Bash |
| 110 scripts/template.sh: a safe starting point | `example_110.sh` | Chapter 15. Ansible and Bash |
| 111 cleanup-old-backups.sh (legacy, before) | `example_111.sh` | Chapter 15. Ansible and Bash |
| 112 cleanup-old-backups.sh (after) | `example_112.sh` | Chapter 15. Ansible and Bash |
| 113 .claude/skills/harden-script/SKILL.md | `example_113.md` | Chapter 15. Ansible and Bash |
| 114 Ansible permission rules for agent sessions | `example_114.json` | Chapter 15. Ansible and Bash |
| 115 roles/node_exporter/molecule/default/molecule.yml | `example_115.yaml` | Chapter 15. Ansible and Bash |
| 116 roles/node_exporter/molecule/default/verify.yml | `example_116.yaml` | Chapter 15. Ansible and Bash |
| 117 Summarize an Ansible check-mode run | `example_117.sh` | Chapter 15. Ansible and Bash |
| 118 Makefile with self-documenting targets | `example_118.mk` | Chapter 15. Ansible and Bash |
| 119 Inventory crontabs across hosts (read-only) | `example_119.sh` | Chapter 15. Ansible and Bash |
| 120 .claude/rules/observability.md | `example_120.md` | Chapter 16. Observability |
| 121 Export alert history from Alertmanager-style JSON | `example_121.sh` | Chapter 16. Observability |
| 122 observability/rules/tracking-api.yaml | `example_122.yaml` | Chapter 16. Observability |
| 123 observability/tests/tracking-api_test.yaml | `example_123.yaml` | Chapter 16. Observability |
| 124 Multi-window burn-rate alert (excerpt) | `example_124.yaml` | Chapter 16. Observability |
| 125 enrich/receiver.py: webhook to enrichment job | `example_125.py` | Chapter 16. Observability |
| 126 enrich/prompt.md | `example_126.md` | Chapter 16. Observability |
| 127 .claude/skills/incident-start/SKILL.md | `example_127.md` | Chapter 17. Incident Response and On-Call |
| 128 .claude/skills/incident-start/template.md | `example_128.md` | Chapter 17. Incident Response and On-Call |
| 129 .claude/skills/rollback-release/SKILL.md | `example_129.md` | Chapter 17. Incident Response and On-Call |
| 130 .claude/skills/incident-update/SKILL.md | `example_130.md` | Chapter 17. Incident Response and On-Call |
| 131 Generate a shift hand-off from incident notes | `example_131.sh` | Chapter 17. Incident Response and On-Call |
| 132 docs/postmortems/template.md | `example_132.md` | Chapter 18. Postmortems, Runbooks and Documentation |
| 133 .claude/skills/postmortem/SKILL.md | `example_133.md` | Chapter 18. Postmortems, Runbooks and Documentation |
| 134 docs/runbooks/tracking-5xx.md | `example_134.md` | Chapter 18. Postmortems, Runbooks and Documentation |
| 135 scripts/runbook_lint.py: verify references | `example_135.py` | Chapter 18. Postmortems, Runbooks and Documentation |
| 136 .github/workflows/runbook-drift.yml (job) | `example_136.yaml` | Chapter 18. Postmortems, Runbooks and Documentation |
| 137 docs/adr/0012-quote-cache.md | `example_137.md` | Chapter 18. Postmortems, Runbooks and Documentation |
| 138 Runbook coverage for paging alerts | `example_138.sh` | Chapter 18. Postmortems, Runbooks and Documentation |
| 139 k8s/tracking/external-secret.yaml | `example_139.yaml` | Chapter 19. DevSecOps |
| 140 .claude/hooks/prompt_secrets.py | `example_140.py` | Chapter 19. DevSecOps |
| 141 scripts/secret-scan.sh: scan history and summarize | `example_141.sh` | Chapter 19. DevSecOps |
| 142 .claude/skills/secret-leak/SKILL.md | `example_142.md` | Chapter 19. DevSecOps |
| 143 .claude/agents/security-reviewer.md | `example_143.md` | Chapter 19. DevSecOps |
| 144 Script injection: vulnerable and fixed | `example_144.yaml` | Chapter 19. DevSecOps |
| 145 scripts/check-action-pins.sh | `example_145.sh` | Chapter 19. DevSecOps |
| 146 Run checkov and hand the triage to Claude | `example_146.sh` | Chapter 19. DevSecOps |
| 147 .claude/skills/audit-evidence/SKILL.md | `example_147.md` | Chapter 19. DevSecOps |
| 148 Summarize tool calls from the audit log for a session | `example_148.sh` | Chapter 19. DevSecOps |
| 149 docs/ai-agent-policy.md (outline) | `example_149.md` | Chapter 20. Team Adoption and Governance |
| 150 managed-settings.json for Lumen Freight | `example_150.json` | Chapter 20. Team Adoption and Governance |
| 151 .claude-plugin/marketplace.json (internal marketplace) | `example_151.json` | Chapter 20. Team Adoption and Governance |
| 152 otel-collector.yaml: receive and expose to Prometheus | `example_152.yaml` | Chapter 21. Cost, Performance and Model Selection |
| 153 ci/claude/run-and-record.sh: log cost per run | `example_153.sh` | Chapter 21. Cost, Performance and Model Selection |
| 154 .claude/hooks/bound_output.py | `example_154.py` | Chapter 21. Cost, Performance and Model Selection |
| 155 Path filters and concurrency for a review workflow | `example_155.yaml` | Chapter 21. Cost, Performance and Model Selection |
| 156 .claude/skills/agent-setup-check/SKILL.md | `example_156.md` | Chapter 22. Capstone: An Agent-Assisted Platform |
| 157 scripts/agent-setup-check.sh: deterministic checks | `example_157.sh` | Chapter 22. Capstone: An Agent-Assisted Platform |
| 158 .claude/skills/new-service/SKILL.md | `example_158.md` | Chapter 22. Capstone: An Agent-Assisted Platform |
| 159 Install from the signed apt repository (stable) | `example_159.sh` | Appendix A. Installation and Troubleshooting Quick Guide |
| 160 Network settings in ~/.claude/settings.json | `example_160.json` | Appendix A. Installation and Troubleshooting Quick Guide |
| 161 Template: CLAUDE.md for an infrastructure repo | `example_161.md` | Appendix B. CLAUDE.md and Rules Templates |
| 162 Template: CLAUDE.md for a service repo | `example_162.md` | Appendix B. CLAUDE.md and Rules Templates |
| 163 Template: root CLAUDE.md for a monorepo | `example_163.md` | Appendix B. CLAUDE.md and Rules Templates |
| 164 Template: ~/.claude/CLAUDE.md (personal) | `example_164.md` | Appendix B. CLAUDE.md and Rules Templates |
| 165 Template: CLAUDE.local.md (not committed) | `example_165.md` | Appendix B. CLAUDE.md and Rules Templates |
| 166 Template: managed policy CLAUDE.md | `example_166.md` | Appendix B. CLAUDE.md and Rules Templates |
| 167 Template: .claude/rules/github-actions.md | `example_167.md` | Appendix B. CLAUDE.md and Rules Templates |
| 168 Template: .claude/rules/python-services.md | `example_168.md` | Appendix B. CLAUDE.md and Rules Templates |
| 169 Template: .claude/rules/sql-migrations.md | `example_169.md` | Appendix B. CLAUDE.md and Rules Templates |
| 170 .claude/settings.json: complete baseline | `example_170.json` | Appendix C. Hook, Skill and Subagent Library |
| 171 bootstrap-agent-setup.sh: install the library | `example_171.sh` | Appendix C. Hook, Skill and Subagent Library |
| 172 lab/up.sh: create the lab cluster | `example_172.sh` | Appendix G. A Practice Lab for Agent-Assisted Operations |
| 173 lab/.claude/settings.json | `example_173.json` | Appendix G. A Practice Lab for Agent-Assisted Operations |
| 174 lab/k8s/ex1-web.yaml | `example_174.yaml` | Appendix G. A Practice Lab for Agent-Assisted Operations |
| 175 lab/k8s/ex2-reports.yaml | `example_175.yaml` | Appendix G. A Practice Lab for Agent-Assisted Operations |
| 176 lab/k8s/ex3-worker.yaml | `example_176.yaml` | Appendix G. A Practice Lab for Agent-Assisted Operations |
| 177 lab/k8s/ex4-deny-egress.yaml | `example_177.yaml` | Appendix G. A Practice Lab for Agent-Assisted Operations |
| 178 lab/tf/main.tf (starting point) | `example_178.tf` | Appendix G. A Practice Lab for Agent-Assisted Operations |
| 179 lab/ci/make-log.sh: generate a noisy failing log | `example_179.sh` | Appendix G. A Practice Lab for Agent-Assisted Operations |
| 180 lab/triage-all.sh: headless triage per workload | `example_180.sh` | Appendix G. A Practice Lab for Agent-Assisted Operations |
| 181 lab/down.sh: remove the lab | `example_181.sh` | Appendix G. A Practice Lab for Agent-Assisted Operations |

## License

The code is released under the MIT License (see the LICENSE file in the root of this repository). Third-party libraries, tools and models keep their own licenses.
