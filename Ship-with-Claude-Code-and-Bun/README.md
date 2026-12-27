# Code of "Ship with Claude Code and Bun"

Run `bun install` here and in `pulseboard/` first. Examples were run with Bun 1.5.0 on Linux.

- Numbered files (`example_NN.*`): programs of the chapters. Run them from this folder: `bun example_01.ts`, `bash example_02.sh`.
- `pulseboard/`: the complete project in its **final** state. In the book, some of its files appear first in an earlier version (for example `src/app.ts` in Chapter 10) and change later. The example of Chapter 15 that corrects the store is already applied, so `example_100.sh` will not work on it again.
- `templates/`: the requests of Appendix B.
- Some scripts need git, curl, openssl, python3, or bubblewrap.

Security: read `pulseboard/.claude/` before you trust the folder in Claude Code. It contains hooks that run programs.

## License

The code is released under the MIT License (see the LICENSE file in the root of this repository). Third-party libraries, tools and models keep their own licenses.

| Example | File | Chapter |
|---|---|---|
| 01 | `example_01.ts` | Chapter 1. Working with a Coding Agent |
| 02 | `example_02.sh` | Chapter 1. Working with a Coding Agent |
| 03 | `example_03.sh` | Chapter 2. Setup and Your First Session |
| 04 | `slug.ts` | Chapter 2. Setup and Your First Session |
| 05 | `slug.test.ts` | Chapter 2. Setup and Your First Session |
| 06 | `example_06.ts` | Chapter 2. Setup and Your First Session |
| 07 | `example_07.ts` | Chapter 2. Setup and Your First Session |
| 08 | `report.ts` | Chapter 2. Setup and Your First Session |
| 09 | `report.test.ts` | Chapter 2. Setup and Your First Session |
| 10 | `example_10.ts` | Chapter 2. Setup and Your First Session |
| 11 | `example_11.ts` | Chapter 3. The Bun You Need to Know |
| 12 | `example_12.ts` | Chapter 3. The Bun You Need to Know |
| 13 | `example_13.ts` | Chapter 3. The Bun You Need to Know |
| 14 | `example_14.ts` | Chapter 3. The Bun You Need to Know |
| 15 | `example_15.ts` | Chapter 3. The Bun You Need to Know |
| 16 | `price.test.ts` | Chapter 3. The Bun You Need to Know |
| 17 | `example_17.ts` | Chapter 3. The Bun You Need to Know |
| 18 | `example_18.ts` | Chapter 3. The Bun You Need to Know |
| 19 | `messy/order.ts` | Chapter 3. The Bun You Need to Know |
| 20 | `example_20.sh` | Chapter 3. The Bun You Need to Know |
| 21 | `scripts.json` | Chapter 3. The Bun You Need to Know |
| 22 | `example_22.sh` | Chapter 3. The Bun You Need to Know |
| 23 | `duration.test.ts` | Chapter 4. Requests That Get Results |
| 24 | `prices.ts` | Chapter 4. Requests That Get Results |
| 25 | `prices.test.ts` | Chapter 4. Requests That Get Results |
| 26 | `example_26.ts` | Chapter 4. Requests That Get Results |
| 27 | `example_27.ts` | Chapter 4. Requests That Get Results |
| 28 | `request.txt` | Chapter 4. Requests That Get Results |
| 29 | `pulseboard/CLAUDE.md` | Chapter 5. CLAUDE.md and Project Rules |
| 30 | `pulseboard/tools/weigh.ts` | Chapter 5. CLAUDE.md and Project Rules |
| 31 | `pulseboard/.claude/rules/testing.md` | Chapter 5. CLAUDE.md and Project Rules |
| 32 | `pulseboard/.claude/rules/page.md` | Chapter 5. CLAUDE.md and Project Rules |
| 33 | `example_33.sh` | Chapter 5. CLAUDE.md and Project Rules |
| 34 | `pulseboard/test/architecture.test.ts` | Chapter 5. CLAUDE.md and Project Rules |
| 35 | `pulseboard/tools/check-instructions.ts` | Chapter 5. CLAUDE.md and Project Rules |
| 36 | `example_36.sh` | Chapter 5. CLAUDE.md and Project Rules |
| 37 | `example_37.ts` | Chapter 6. Managing Context and Long Sessions |
| 38 | `example_38.sh` | Chapter 6. Managing Context and Long Sessions |
| 39 | `pulseboard/tools/outline.ts` | Chapter 6. Managing Context and Long Sessions |
| 40 | `example_40.sh` | Chapter 6. Managing Context and Long Sessions |
| 41 | `MIGRATION.md` | Chapter 6. Managing Context and Long Sessions |
| 42 | `pulseboard/.claude/settings.json` | Chapter 7. Permissions and Sandboxing |
| 43 | `example_43.ts` | Chapter 7. Permissions and Sandboxing |
| 44 | `sandbox.json` | Chapter 7. Permissions and Sandboxing |
| 45 | `example_45.sh` | Chapter 7. Permissions and Sandboxing |
| 46 | `pulseboard/tools/secrets.ts` | Chapter 7. Permissions and Sandboxing |
| 47 | `example_47.sh` | Chapter 7. Permissions and Sandboxing |
| 48 | `pulseboard/SPEC.md` | Chapter 8. From Idea to Spec and Plan |
| 49 | `pulseboard/PLAN.md` | Chapter 8. From Idea to Spec and Plan |
| 50 | `pulseboard/package.json` | Chapter 8. From Idea to Spec and Plan |
| 51 | `pulseboard/tsconfig.json` | Chapter 8. From Idea to Spec and Plan |
| 52 | `pulseboard/.gitignore` | Chapter 8. From Idea to Spec and Plan |
| 53 | `pulseboard/bunfig.toml` | Chapter 8. From Idea to Spec and Plan |
| 54 | `pulseboard/src/types.ts` | Chapter 8. From Idea to Spec and Plan |
| 55 | `pulseboard/DECISIONS.md` | Chapter 8. From Idea to Spec and Plan |
| 56 | `pulseboard/src/db/sql/001_initial.sql` | Chapter 9. The Data Layer |
| 57 | `pulseboard/src/db/open.ts` | Chapter 9. The Data Layer |
| 58 | `pulseboard/src/assets.d.ts` | Chapter 9. The Data Layer |
| 59 | `pulseboard/src/db/store.ts` | Chapter 9. The Data Layer |
| 60 | `pulseboard/test/store.test.ts` | Chapter 9. The Data Layer |
| 61 | `example_61.sh` | Chapter 9. The Data Layer |
| 62 | `pulseboard/src/validate.ts` | Chapter 10. The API |
| 63 | `pulseboard/src/http.ts` | Chapter 10. The API |
| 64 | `pulseboard/src/app.ts` | Chapter 10. The API |
| 65 | `pulseboard/test/api.test.ts` | Chapter 10. The API |
| 66 | `example_66.ts` | Chapter 10. The API |
| 67 | `pulseboard/src/monitor/decide.ts` | Chapter 11. Scheduled Checks and Alerts |
| 68 | `pulseboard/test/decide.test.ts` | Chapter 11. Scheduled Checks and Alerts |
| 69 | `pulseboard/src/monitor/probe.ts` | Chapter 11. Scheduled Checks and Alerts |
| 70 | `pulseboard/test/probe.test.ts` | Chapter 11. Scheduled Checks and Alerts |
| 71 | `pulseboard/src/monitor/notify.ts` | Chapter 11. Scheduled Checks and Alerts |
| 72 | `pulseboard/src/monitor/engine.ts` | Chapter 11. Scheduled Checks and Alerts |
| 73 | `pulseboard/test/engine.test.ts` | Chapter 11. Scheduled Checks and Alerts |
| 74 | `pulseboard/test/notify.test.ts` | Chapter 11. Scheduled Checks and Alerts |
| 75 | `example_75.ts` | Chapter 11. Scheduled Checks and Alerts |
| 76 | `example_76.ts` | Chapter 11. Scheduled Checks and Alerts |
| 77 | `pulseboard/src/page/render.ts` | Chapter 12. The Live Status Page |
| 78 | `pulseboard/src/page/style.css` | Chapter 12. The Live Status Page |
| 79 | `pulseboard/src/page/live.js` | Chapter 12. The Live Status Page |
| 80 | `pulseboard/src/page/board.ts` | Chapter 12. The Live Status Page |
| 81 | `pulseboard/test/board.test.ts` | Chapter 12. The Live Status Page |
| 82 | `pulseboard/src/main.ts` | Chapter 12. The Live Status Page |
| 83 | `example_83.sh` | Chapter 12. The Live Status Page |
| 84 | `example_84.sh` | Chapter 12. The Live Status Page |
| 85 | `useless.test.ts` | Chapter 13. Tests the Agent Must Pass |
| 86 | `pulseboard/tools/test-guard.ts` | Chapter 13. Tests the Agent Must Pass |
| 87 | `example_87.sh` | Chapter 13. Tests the Agent Must Pass |
| 88 | `example_88.sh` | Chapter 13. Tests the Agent Must Pass |
| 89 | `pulseboard/tools/mutate.ts` | Chapter 13. Tests the Agent Must Pass |
| 90 | `example_90.sh` | Chapter 13. Tests the Agent Must Pass |
| 91 | `pulseboard/test/limits.test.ts` | Chapter 13. Tests the Agent Must Pass |
| 92 | `pulseboard/test/decide.property.test.ts` | Chapter 13. Tests the Agent Must Pass |
| 93 | `pulseboard/test/process.test.ts` | Chapter 13. Tests the Agent Must Pass |
| 94 | `pulseboard/tools/risk.ts` | Chapter 14. Reviewing Code You Didn't Write |
| 95 | `example_95.sh` | Chapter 14. Reviewing Code You Didn't Write |
| 96 | `reminders.ts` | Chapter 14. Reviewing Code You Didn't Write |
| 97 | `example_97.ts` | Chapter 14. Reviewing Code You Didn't Write |
| 98 | `example_98.ts` | Chapter 14. Reviewing Code You Didn't Write |
| 99 | `example_99.ts` | Chapter 15. Debugging Together |
| 100 | `example_100.sh` | Chapter 15. Debugging Together |
| 101 | `example_101.sh` | Chapter 15. Debugging Together |
| 102 | `example_102.ts` | Chapter 15. Debugging Together |
| 103 | `example_103.ts` | Chapter 15. Debugging Together |
| 104 | `example_104.ts` | Chapter 16. Security for Agent-Written Code |
| 105 | `pulseboard/src/monitor/guard.ts` | Chapter 16. Security for Agent-Written Code |
| 106 | `pulseboard/test/guard.test.ts` | Chapter 16. Security for Agent-Written Code |
| 107 | `pulseboard/tools/verify-webhook.ts` | Chapter 16. Security for Agent-Written Code |
| 108 | `pulseboard/test/verify.test.ts` | Chapter 16. Security for Agent-Written Code |
| 109 | `install.toml` | Chapter 16. Security for Agent-Written Code |
| 110 | `pulseboard/.claude/skills/new-migration/SKILL.md` | Chapter 17. Skills |
| 111 | `pulseboard/.claude/skills/new-migration/create.ts` | Chapter 17. Skills |
| 112 | `example_112.sh` | Chapter 17. Skills |
| 113 | `pulseboard/src/db/sql/002_add_paused.sql` | Chapter 17. Skills |
| 114 | `pulseboard/test/migrations.test.ts` | Chapter 17. Skills |
| 115 | `pulseboard/test/pause.test.ts` | Chapter 17. Skills |
| 116 | `pulseboard/.claude/skills/release/SKILL.md` | Chapter 17. Skills |
| 117 | `pulseboard/.claude/hooks/protect.ts` | Chapter 18. Hooks |
| 118 | `example_118.sh` | Chapter 18. Hooks |
| 119 | `pulseboard/.claude/hooks/edited.ts` | Chapter 18. Hooks |
| 120 | `example_120.sh` | Chapter 18. Hooks |
| 121 | `pulseboard/.claude/hooks/finish.ts` | Chapter 18. Hooks |
| 122 | `example_122.sh` | Chapter 18. Hooks |
| 123 | `pulseboard/.claude/hooks/started.ts` | Chapter 18. Hooks |
| 124 | `example_124.sh` | Chapter 18. Hooks |
| 125 | `pulseboard/.claude/settings.json` | Chapter 18. Hooks |
| 126 | `pulseboard/.claude/agents/spec-reviewer.md` | Chapter 19. Subagents and Parallel Work |
| 127 | `example_127.sh` | Chapter 19. Subagents and Parallel Work |
| 128 | `pulseboard/tools/mcp.ts` | Chapter 20. MCP |
| 129 | `pulseboard/test/mcp.test.ts` | Chapter 20. MCP |
| 130 | `pulseboard/.mcp.json` | Chapter 20. MCP |
| 131 | `pulseboard/.github/workflows/ci.yml` | Chapter 21. Automation and CI |
| 132 | `pulseboard/tools/frozen.ts` | Chapter 21. Automation and CI |
| 133 | `example_133.sh` | Chapter 21. Automation and CI |
| 134 | `pulseboard/tools/ai-review.ts` | Chapter 21. Automation and CI |
| 135 | `example_135.sh` | Chapter 21. Automation and CI |
| 136 | `claude.yml` | Chapter 21. Automation and CI |
| 137 | `example_137.sh` | Chapter 22. Deploying Pulseboard |
| 138 | `pulseboard/deploy/Dockerfile` | Chapter 22. Deploying Pulseboard |
| 139 | `pulseboard/deploy/pulseboard.service` | Chapter 22. Deploying Pulseboard |
| 140 | `pulseboard/deploy/Caddyfile` | Chapter 22. Deploying Pulseboard |
| 141 | `pulseboard/tools/smoke.ts` | Chapter 22. Deploying Pulseboard |
| 142 | `example_142.sh` | Chapter 22. Deploying Pulseboard |
| 143 | `pulseboard/deploy/release.sh` | Chapter 22. Deploying Pulseboard |
| 144 | `pulseboard/tools/check-backup.ts` | Chapter 22. Deploying Pulseboard |
| 145 | `example_145.sh` | Chapter 22. Deploying Pulseboard |
| 146 | `example_146.ts` | Chapter 22. Deploying Pulseboard |
| 147 | `AGREEMENTS.md` | Chapter 23. Costs and Teamwork |
| 148 | `templates/understand.txt` | Appendix B. Templates |
| 149 | `templates/bug.txt` | Appendix B. Templates |
| 150 | `templates/feature.txt` | Appendix B. Templates |
| 151 | `templates/refactor.txt` | Appendix B. Templates |
| 152 | `templates/review.txt` | Appendix B. Templates |
| 153 | `templates/handover.txt` | Appendix B. Templates |
