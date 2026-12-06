# Create Your Own AI Agents with Ollama and MCP — Code Examples

Companion code for the book **Create Your Own AI Agents with Ollama and MCP: A Beginner’s Guide to Building Private, Self-Hosted, Autonomous AI Agents on Your Own Server**, by Óscar Gómez Fernández.

This folder contains every code listing from the book (231 files), organised by chapter. Each file starts with the listing number inside its chapter, followed by the name of the section where it appears, so you can find it in the book easily.

## What you need

- A VPS (or your own computer) running **Ubuntu 22.04/24.04 LTS** — see Chapter 2
- **Ollama** with a tool-calling model; the book uses `qwen2.5:7b` — see Chapter 3
- **Python 3.10+** with a virtual environment (`python3 -m venv venv`)
- The Python packages each chapter installs, mainly `requests`, `mcp`, `fastapi` and `uvicorn`

## How to use these files

1. Read the matching section in the book first: the text explains what each listing does and why.
2. Copy the file to your server, or clone this repository.
3. Replace placeholders such as `YOUR_SERVER_IP`, `yourdomain.com` or `your-search-key-here` with your own values.
4. Shell scripts (`.sh`) that start with `#!/bin/bash` can be run with `bash script.sh`. Python files (`.py`) run with `python3 file.py` inside your virtual environment.

Some listings are short snippets that are meant to be added to a larger program from an earlier chapter, not run on their own. The text next to them in the book says where they belong. Files ending in `.txt` hold notes, sample output, troubleshooting tips or a project layout.

| File type | Contents |
|---|---|
| `.py` | Python code |
| `.sh` | Shell commands and scripts |
| `.sql` | SQLite schemas |
| `.service` | systemd unit files |
| `.conf` | Nginx configuration |
| `.json` | Example API responses |
| `.example` | Example environment file |
| `.txt` | Notes, traces, troubleshooting tips and layouts |

## Contents

### Chapter 1: Why Build Your Own AI Agents

| File | Book section |
|---|---|
| [`01_troubleshooting_im_not_sure_my_use_case_actually.txt`](chapter_01/01_troubleshooting_im_not_sure_my_use_case_actually.txt) | Troubleshooting |
| [`02_troubleshooting_i_want_to_try_an_agent_right_now.sh`](chapter_01/02_troubleshooting_i_want_to_try_an_agent_right_now.sh) | Troubleshooting |

### Chapter 2: Setting Up Your VPS and Ollama

| File | Book section |
|---|---|
| [`01_securing_the_server.sh`](chapter_02/01_securing_the_server.sh) | Securing the Server |
| [`02_securing_the_server.sh`](chapter_02/02_securing_the_server.sh) | Securing the Server |
| [`03_securing_the_server.sh`](chapter_02/03_securing_the_server.sh) | Securing the Server |
| [`04_securing_the_server.sh`](chapter_02/04_securing_the_server.sh) | Securing the Server |
| [`05_securing_the_server.sh`](chapter_02/05_securing_the_server.sh) | Securing the Server |
| [`06_installing_ollama.sh`](chapter_02/06_installing_ollama.sh) | Installing Ollama |
| [`07_confirming_everything_works.sh`](chapter_02/07_confirming_everything_works.sh) | Confirming Everything Works |
| [`08_a_provisioning_checklist.txt`](chapter_02/08_a_provisioning_checklist.txt) | A Provisioning Checklist |
| [`09_verify_setup.sh`](chapter_02/09_verify_setup.sh) | A Post-Install Verification Script |
| [`10_confirming_firewall_rules_persist.sh`](chapter_02/10_confirming_firewall_rules_persist.sh) | Confirming Firewall Rules Persist |
| [`11_comparing_this_chapters_steps_to_a_full_hardening.sh`](chapter_02/11_comparing_this_chapters_steps_to_a_full_hardening.sh) | Comparing This Chapter's Steps to a Full Hardening Pass |
| [`12_initial_setup.sh`](chapter_02/12_initial_setup.sh) | A Complete Setup Script |
| [`13_verify_firewall.sh`](chapter_02/13_verify_firewall.sh) | A Complete Firewall Verification |
| [`14_troubleshooting_locked_out_after_disabling.txt`](chapter_02/14_troubleshooting_locked_out_after_disabling.txt) | Troubleshooting |
| [`15_troubleshooting_systemctl_status_ollama_shows.sh`](chapter_02/15_troubleshooting_systemctl_status_ollama_shows.sh) | Troubleshooting |

### Chapter 3: Choosing an Agent-Capable Model

| File | Book section |
|---|---|
| [`01_models_known_to_handle_tool_calling_well.sh`](chapter_03/01_models_known_to_handle_tool_calling_well.sh) | Models Known to Handle Tool Calling Well |
| [`02_verifying_tool_calling_support_yourself.sh`](chapter_03/02_verifying_tool_calling_support_yourself.sh) | Verifying Tool-Calling Support Yourself |
| [`03_verifying_tool_calling_support_yourself.json`](chapter_03/03_verifying_tool_calling_support_yourself.json) | Verifying Tool-Calling Support Yourself |
| [`04_setting_a_reasonable_context_window.sh`](chapter_03/04_setting_a_reasonable_context_window.sh) | Setting a Reasonable Context Window |
| [`05_tool_bench.py`](chapter_03/05_tool_bench.py) | Comparing Tool-Calling Reliability Yourself |
| [`06_fallback_strategies_when_tool_calling_fails.py`](chapter_03/06_fallback_strategies_when_tool_calling_fails.py) | Fallback Strategies When Tool-Calling Fails |
| [`07_a_note_on_context_window_vs_ram_trade_offs.py`](chapter_03/07_a_note_on_context_window_vs_ram_trade_offs.py) | A Note on Context Window vs. RAM Trade-offs |
| [`08_interactive_testing_before_automating.txt`](chapter_03/08_interactive_testing_before_automating.txt) | Interactive Testing Before Automating |
| [`09_troubleshooting_the_model_responds_with_plain_text.txt`](chapter_03/09_troubleshooting_the_model_responds_with_plain_text.txt) | Troubleshooting |
| [`10_troubleshooting_the_tool_calls_arguments_are.txt`](chapter_03/10_troubleshooting_the_tool_calls_arguments_are.txt) | Troubleshooting |

### Chapter 4: What Makes an "Agent": The Reasoning Loop

| File | Book section |
|---|---|
| [`01_why_the_loop_needs_full_history_not_just_the.py`](chapter_04/01_why_the_loop_needs_full_history_not_just_the.py) | Why the Loop Needs Full History, Not Just the Latest Step |
| [`02_minimal_loop.py`](chapter_04/02_minimal_loop.py) | A Minimal Reasoning Loop in Python |
| [`03_a_minimal_reasoning_loop_in_python.sh`](chapter_04/03_a_minimal_reasoning_loop_in_python.sh) | A Minimal Reasoning Loop in Python |
| [`04_debugging_a_reasoning_loop_step_by_step.py`](chapter_04/04_debugging_a_reasoning_loop_step_by_step.py) | Debugging a Reasoning Loop Step by Step |
| [`05_single_goal_tasks_vs_multi_turn_conversations.py`](chapter_04/05_single_goal_tasks_vs_multi_turn_conversations.py) | Single-Goal Tasks vs. Multi-Turn Conversations |
| [`06_visualizing_a_real_trace.txt`](chapter_04/06_visualizing_a_real_trace.txt) | Visualizing a Real Trace |
| [`07_instrumenting_the_loop_for_cost_awareness.py`](chapter_04/07_instrumenting_the_loop_for_cost_awareness.py) | Instrumenting the Loop for Cost Awareness |
| [`08_a_complete_annotated_loop.py`](chapter_04/08_a_complete_annotated_loop.py) | A Complete Annotated Loop |
| [`09_full_example.py`](chapter_04/09_full_example.py) | A Full Working Example With Real Tools |
| [`10_troubleshooting_the_loop_runs_to_the_step_limit.py`](chapter_04/10_troubleshooting_the_loop_runs_to_the_step_limit.py) | Troubleshooting |
| [`11_troubleshooting_tool_calls_is_present_but.py`](chapter_04/11_troubleshooting_tool_calls_is_present_but.py) | Troubleshooting |

### Chapter 5: Giving Your Agent Tools: Function Calling with Ollama

| File | Book section |
|---|---|
| [`01_the_anatomy_of_a_tool_definition.py`](chapter_05/01_the_anatomy_of_a_tool_definition.py) | The Anatomy of a Tool Definition |
| [`02_implementing_the_tool_function.py`](chapter_05/02_implementing_the_tool_function.py) | Implementing the Tool Function |
| [`03_wiring_it_into_the_loop.py`](chapter_05/03_wiring_it_into_the_loop.py) | Wiring It Into the Loop |
| [`04_wiring_it_into_the_loop.py`](chapter_05/04_wiring_it_into_the_loop.py) | Wiring It Into the Loop |
| [`05_a_second_tool_fetching_real_data.py`](chapter_05/05_a_second_tool_fetching_real_data.py) | A Second Tool: Fetching Real Data |
| [`06_a_second_tool_fetching_real_data.py`](chapter_05/06_a_second_tool_fetching_real_data.py) | A Second Tool: Fetching Real Data |
| [`07_async_tools_for_slow_operations.py`](chapter_05/07_async_tools_for_slow_operations.py) | Async Tools for Slow Operations |
| [`08_type_coercion_and_argument_validation.py`](chapter_05/08_type_coercion_and_argument_validation.py) | Type Coercion and Argument Validation |
| [`09_a_tool_for_reading_structured_data.py`](chapter_05/09_a_tool_for_reading_structured_data.py) | A Tool for Reading Structured Data |
| [`10_a_tool_for_file_listing.py`](chapter_05/10_a_tool_for_file_listing.py) | A Tool for File Listing |
| [`11_testing_tools_in_isolation.py`](chapter_05/11_testing_tools_in_isolation.py) | Testing Tools in Isolation |
| [`12_a_tool_that_calls_another_tool_internally.py`](chapter_05/12_a_tool_that_calls_another_tool_internally.py) | A Tool That Calls Another Tool Internally |
| [`13_tools.py`](chapter_05/13_tools.py) | A Complete Tools Module |
| [`14_building_a_tool_test_harness.py`](chapter_05/14_building_a_tool_test_harness.py) | Building a Tool Test Harness |
| [`15_troubleshooting_the_model_calls_a_tool_with.txt`](chapter_05/15_troubleshooting_the_model_calls_a_tool_with.txt) | Troubleshooting |
| [`16_troubleshooting_typeerror_calculator_got_an.py`](chapter_05/16_troubleshooting_typeerror_calculator_got_an.py) | Troubleshooting |

### Chapter 6: Understanding MCP: The Model Context Protocol

| File | Book section |
|---|---|
| [`01_a_worked_example_two_systems_one_protocol.txt`](chapter_06/01_a_worked_example_two_systems_one_protocol.txt) | A Worked Example: Two Systems, One Protocol |
| [`02_a_minimal_mcp_message_exchange_fully_spelled_out.txt`](chapter_06/02_a_minimal_mcp_message_exchange_fully_spelled_out.txt) | A Minimal MCP Message Exchange, Fully Spelled Out |
| [`03_troubleshooting_im_not_sure_whether_i_need_mcp_or.txt`](chapter_06/03_troubleshooting_im_not_sure_whether_i_need_mcp_or.txt) | Troubleshooting |

### Chapter 7: Building Your First MCP Server

| File | Book section |
|---|---|
| [`01_setting_up_the_sdk.sh`](chapter_07/01_setting_up_the_sdk.sh) | Setting Up the SDK |
| [`02_server.py`](chapter_07/02_server.py) | A Minimal Server |
| [`03_a_minimal_server.sh`](chapter_07/03_a_minimal_server.sh) | A Minimal Server |
| [`04_testing_the_server_with_the_official_inspector.sh`](chapter_07/04_testing_the_server_with_the_official_inspector.sh) | Testing the Server with the Official Inspector |
| [`05_adding_input_validation.py`](chapter_07/05_adding_input_validation.py) | Adding Input Validation |
| [`06_a_third_tool_searching_notes.py`](chapter_07/06_a_third_tool_searching_notes.py) | A Third Tool: Searching Notes |
| [`07_understanding_what_happens_under_the_hood.txt`](chapter_07/07_understanding_what_happens_under_the_hood.txt) | Understanding What Happens Under the Hood |
| [`08_exposing_resources_not_just_tools.py`](chapter_07/08_exposing_resources_not_just_tools.py) | Exposing Resources, Not Just Tools |
| [`09_versioning_and_sharing_your_server.sh`](chapter_07/09_versioning_and_sharing_your_server.sh) | Versioning and Sharing Your Server |
| [`10_error_handling_within_tools.py`](chapter_07/10_error_handling_within_tools.py) | Error Handling Within Tools |
| [`11_test_server.py`](chapter_07/11_test_server.py) | Unit Testing an MCP Server |
| [`12_notes.py`](chapter_07/12_notes.py) | Organizing a Larger Server |
| [`13_a_more_complete_notes_server.py`](chapter_07/13_a_more_complete_notes_server.py) | A More Complete Notes Server |
| [`14_server.py`](chapter_07/14_server.py) | The Complete Server, Assembled |
| [`15_logging_within_an_mcp_server.py`](chapter_07/15_logging_within_an_mcp_server.py) | Logging Within an MCP Server |
| [`16_troubleshooting_pip_install_mcp_fails_or_is.sh`](chapter_07/16_troubleshooting_pip_install_mcp_fails_or_is.sh) | Troubleshooting |
| [`17_troubleshooting_the_inspector_command_fails_with.sh`](chapter_07/17_troubleshooting_the_inspector_command_fails_with.sh) | Troubleshooting |
| [`18_troubleshooting_add_note_silently_fails_to_create.sh`](chapter_07/18_troubleshooting_add_note_silently_fails_to_create.sh) | Troubleshooting |

### Chapter 8: Connecting Your Agent to MCP Servers

| File | Book section |
|---|---|
| [`01_setting_up_the_client_side.sh`](chapter_08/01_setting_up_the_client_side.sh) | Setting Up the Client Side |
| [`02_mcp_client.py`](chapter_08/02_mcp_client.py) | Connecting to a Server |
| [`03_listing_available_tools.py`](chapter_08/03_listing_available_tools.py) | Listing Available Tools |
| [`04_converting_mcp_tools_to_ollamas_format.py`](chapter_08/04_converting_mcp_tools_to_ollamas_format.py) | Converting MCP Tools to Ollama’s Format |
| [`05_calling_a_tool_through_mcp.py`](chapter_08/05_calling_a_tool_through_mcp.py) | Calling a Tool Through MCP |
| [`06_putting_it_together_an_mcp_powered_agent_loop.py`](chapter_08/06_putting_it_together_an_mcp_powered_agent_loop.py) | Putting It Together: An MCP-Powered Agent Loop |
| [`07_connecting_to_multiple_servers_at_once.py`](chapter_08/07_connecting_to_multiple_servers_at_once.py) | Connecting to Multiple Servers at Once |
| [`08_handling_server_disconnections_gracefully.py`](chapter_08/08_handling_server_disconnections_gracefully.py) | Handling Server Disconnections Gracefully |
| [`09_caching_tool_discovery.py`](chapter_08/09_caching_tool_discovery.py) | Caching Tool Discovery |
| [`10_connection_pooling_for_concurrent_runs.py`](chapter_08/10_connection_pooling_for_concurrent_runs.py) | Connection Pooling for Concurrent Runs |
| [`11_mcp_cli.py`](chapter_08/11_mcp_cli.py) | A CLI for Manual MCP Testing |
| [`12_a_fallback_when_a_server_is_unavailable.py`](chapter_08/12_a_fallback_when_a_server_is_unavailable.py) | A Fallback When a Server Is Unavailable |
| [`13_debugging_a_client_connection_step_by_step.py`](chapter_08/13_debugging_a_client_connection_step_by_step.py) | Debugging a Client Connection Step by Step |
| [`14_mcp_client.py`](chapter_08/14_mcp_client.py) | The Complete Client, Assembled |
| [`15_a_health_check_for_mcp_servers.py`](chapter_08/15_a_health_check_for_mcp_servers.py) | A Health Check for MCP Servers |
| [`16_a_note_on_testing_client_code_without_a_real.py`](chapter_08/16_a_note_on_testing_client_code_without_a_real.py) | A Note on Testing Client Code Without a Real Server |
| [`17_troubleshooting_the_subprocess_connection_hangs_on.sh`](chapter_08/17_troubleshooting_the_subprocess_connection_hangs_on.sh) | Troubleshooting |
| [`18_troubleshooting_runtimewarning_coroutine_was_never.txt`](chapter_08/18_troubleshooting_runtimewarning_coroutine_was_never.txt) | Troubleshooting |
| [`19_troubleshooting_call_tool_returns_an_empty_result.txt`](chapter_08/19_troubleshooting_call_tool_returns_an_empty_result.txt) | Troubleshooting |

### Chapter 9: Agent Memory: Short-Term and Long-Term

| File | Book section |
|---|---|
| [`01_schema.sql`](chapter_09/01_schema.sql) | Long-Term Memory: A Simple Fact Store |
| [`02_memory.py`](chapter_09/02_memory.py) | Long-Term Memory: A Simple Fact Store |
| [`03_giving_the_agent_its_own_memory_tools.py`](chapter_09/03_giving_the_agent_its_own_memory_tools.py) | Giving the Agent Its Own Memory Tools |
| [`04_injecting_long_term_memory_into_new_sessions.py`](chapter_09/04_injecting_long_term_memory_into_new_sessions.py) | Injecting Long-Term Memory Into New Sessions |
| [`05_forgetting_on_purpose.py`](chapter_09/05_forgetting_on_purpose.py) | Forgetting on Purpose |
| [`06_structured_vs_unstructured_memory.sql`](chapter_09/06_structured_vs_unstructured_memory.sql) | Structured vs. Unstructured Memory |
| [`07_structured_vs_unstructured_memory.py`](chapter_09/07_structured_vs_unstructured_memory.py) | Structured vs. Unstructured Memory |
| [`08_memory_conflicts_and_resolution.py`](chapter_09/08_memory_conflicts_and_resolution.py) | Memory Conflicts and Resolution |
| [`09_memory_privacy_considerations.sh`](chapter_09/09_memory_privacy_considerations.sh) | Memory Privacy Considerations |
| [`10_a_simple_memory_summarization_pass.py`](chapter_09/10_a_simple_memory_summarization_pass.py) | A Simple Memory Summarization Pass |
| [`11_memory.py`](chapter_09/11_memory.py) | A Complete Memory Module, Assembled |
| [`12_exporting_memory_to_markdown.py`](chapter_09/12_exporting_memory_to_markdown.py) | Exporting Memory to Markdown |
| [`13_troubleshooting_memories_from_one_run_dont_appear.py`](chapter_09/13_troubleshooting_memories_from_one_run_dont_appear.py) | Troubleshooting |
| [`14_troubleshooting_the_agent_never_calls_remember.txt`](chapter_09/14_troubleshooting_the_agent_never_calls_remember.txt) | Troubleshooting |

### Chapter 10: Giving Your Agent Filesystem and Shell Access (Safely)

| File | Book section |
|---|---|
| [`01_sandbox.py`](chapter_10/01_sandbox.py) | Building a Safe Filesystem Tool |
| [`02_building_a_safe_filesystem_tool.py`](chapter_10/02_building_a_safe_filesystem_tool.py) | Building a Safe Filesystem Tool |
| [`03_shell_access_a_much_higher_bar.py`](chapter_10/03_shell_access_a_much_higher_bar.py) | Shell Access: A Much Higher Bar |
| [`04_a_confirmation_step_for_destructive_actions.py`](chapter_10/04_a_confirmation_step_for_destructive_actions.py) | A Confirmation Step for Destructive Actions |
| [`05_test_sandbox.py`](chapter_10/05_test_sandbox.py) | Testing the Sandbox Boundary Directly |
| [`06_testing_the_sandbox_boundary_directly.sh`](chapter_10/06_testing_the_sandbox_boundary_directly.sh) | Testing the Sandbox Boundary Directly |
| [`07_container_based_sandboxing_a_stronger_alternative.sh`](chapter_10/07_container_based_sandboxing_a_stronger_alternative.sh) | Container-Based Sandboxing: A Stronger Alternative |
| [`08_resource_limits_beyond_path_restriction.py`](chapter_10/08_resource_limits_beyond_path_restriction.py) | Resource Limits Beyond Path Restriction |
| [`09_auditing_every_sandbox_action.py`](chapter_10/09_auditing_every_sandbox_action.py) | Auditing Every Sandbox Action |
| [`10_a_read_only_mode_for_first_runs.py`](chapter_10/10_a_read_only_mode_for_first_runs.py) | A Read-Only Mode for First Runs |
| [`11_symlink_attacks_and_why_the_check_above_handles.py`](chapter_10/11_symlink_attacks_and_why_the_check_above_handles.py) | Symlink Attacks and Why the Check Above Handles Them |
| [`12_sandbox.py`](chapter_10/12_sandbox.py) | A Complete Sandbox Module, Assembled |
| [`13_filesystem_quotas.py`](chapter_10/13_filesystem_quotas.py) | Filesystem Quotas |
| [`14_a_sandbox_cleanup_routine.py`](chapter_10/14_a_sandbox_cleanup_routine.py) | A Sandbox Cleanup Routine |
| [`15_shell_tool.py`](chapter_10/15_shell_tool.py) | A Complete Shell Tool, Assembled |
| [`16_troubleshooting_resolve_safe_path_rejects_a_path.py`](chapter_10/16_troubleshooting_resolve_safe_path_rejects_a_path.py) | Troubleshooting |
| [`17_troubleshooting_shell_commands_never_return_output.py`](chapter_10/17_troubleshooting_shell_commands_never_return_output.py) | Troubleshooting |

### Chapter 11: Web Browsing and API Tools for Your Agent

| File | Book section |
|---|---|
| [`01_a_web_search_tool.py`](chapter_11/01_a_web_search_tool.py) | A Web Search Tool |
| [`02_a_page_fetching_tool.py`](chapter_11/02_a_page_fetching_tool.py) | A Page-Fetching Tool |
| [`03_a_general_pattern_wrapping_any_rest_api.py`](chapter_11/03_a_general_pattern_wrapping_any_rest_api.py) | A General Pattern: Wrapping Any REST API |
| [`04_rate_limiting_outbound_requests.py`](chapter_11/04_rate_limiting_outbound_requests.py) | Rate-Limiting Outbound Requests |
| [`05_a_complete_example_weather_tool.py`](chapter_11/05_a_complete_example_weather_tool.py) | A Complete Example: Weather Tool |
| [`06_caching_web_results.py`](chapter_11/06_caching_web_results.py) | Caching Web Results |
| [`07_handling_paginated_results.py`](chapter_11/07_handling_paginated_results.py) | Handling Paginated Results |
| [`08_a_notification_tool.py`](chapter_11/08_a_notification_tool.py) | A Notification Tool |
| [`09_respecting_robotstxt.py`](chapter_11/09_respecting_robotstxt.py) | Respecting robots.txt |
| [`10_a_timeout_budget_across_multiple_fetches.py`](chapter_11/10_a_timeout_budget_across_multiple_fetches.py) | A Timeout Budget Across Multiple Fetches |
| [`11_web_tools.py`](chapter_11/11_web_tools.py) | A Complete Web Tools Module, Assembled |
| [`12_search_result_attribution.py`](chapter_11/12_search_result_attribution.py) | Search Result Attribution |
| [`13_a_url_allowlist.py`](chapter_11/13_a_url_allowlist.py) | A URL Allowlist |
| [`14_weather_agent.py`](chapter_11/14_weather_agent.py) | A Complete Weather + Search Example, Assembled |
| [`15_troubleshooting_fetch_page_returns_mostly.txt`](chapter_11/15_troubleshooting_fetch_page_returns_mostly.txt) | Troubleshooting |
| [`16_troubleshooting_search_api_requests_fail_with_a.sh`](chapter_11/16_troubleshooting_search_api_requests_fail_with_a.sh) | Troubleshooting |

### Chapter 12: Multi-Agent Orchestration: Agents Working Together

| File | Book section |
|---|---|
| [`01_orchestrator.py`](chapter_12/01_orchestrator.py) | The Orchestrator Pattern |
| [`02_defining_three_specialists.py`](chapter_12/02_defining_three_specialists.py) | Defining Three Specialists |
| [`03_the_orchestrator_itself.py`](chapter_12/03_the_orchestrator_itself.py) | The Orchestrator Itself |
| [`04_debugging_multi_agent_systems.py`](chapter_12/04_debugging_multi_agent_systems.py) | Debugging Multi-Agent Systems |
| [`05_sharing_state_between_sub_agents.py`](chapter_12/05_sharing_state_between_sub_agents.py) | Sharing State Between Sub-Agents |
| [`06_cost_aware_orchestration.py`](chapter_12/06_cost_aware_orchestration.py) | Cost-Aware Orchestration |
| [`07_parallel_vs_sequential_sub_agent_execution.py`](chapter_12/07_parallel_vs_sequential_sub_agent_execution.py) | Parallel vs. Sequential Sub-Agent Execution |
| [`08_orchestrator.py`](chapter_12/08_orchestrator.py) | A Complete Orchestrator Module, Assembled |
| [`09_measuring_orchestration_overhead_directly.py`](chapter_12/09_measuring_orchestration_overhead_directly.py) | Measuring Orchestration Overhead Directly |
| [`10_a_complete_orchestrator_example_with_real_tools.py`](chapter_12/10_a_complete_orchestrator_example_with_real_tools.py) | A Complete Orchestrator Example With Real Tools |
| [`11_troubleshooting_the_orchestrator_calls_the_same.py`](chapter_12/11_troubleshooting_the_orchestrator_calls_the_same.py) | Troubleshooting |
| [`12_troubleshooting_a_sub_agent_runs_its_full_step.txt`](chapter_12/12_troubleshooting_a_sub_agent_runs_its_full_step.txt) | Troubleshooting |

### Chapter 13: Guardrails and Safety: Keeping Your Agent Under Control

| File | Book section |
|---|---|
| [`01_guardrail_1_hard_step_limits_revisited.py`](chapter_13/01_guardrail_1_hard_step_limits_revisited.py) | Guardrail 1: Hard Step Limits, Revisited |
| [`02_guardrail_2_detecting_repetition.py`](chapter_13/02_guardrail_2_detecting_repetition.py) | Guardrail 2: Detecting Repetition |
| [`03_guardrail_2_detecting_repetition.py`](chapter_13/03_guardrail_2_detecting_repetition.py) | Guardrail 2: Detecting Repetition |
| [`04_guardrail_3_a_human_approval_step_for_destructive.py`](chapter_13/04_guardrail_3_a_human_approval_step_for_destructive.py) | Guardrail 3: A Human Approval Step for Destructive Actions |
| [`05_guardrail_4_scope_enforcement.py`](chapter_13/05_guardrail_4_scope_enforcement.py) | Guardrail 4: Scope Enforcement |
| [`06_guardrail_5_treating_fetched_content_as_untrusted.py`](chapter_13/06_guardrail_5_treating_fetched_content_as_untrusted.py) | Guardrail 5: Treating Fetched Content as Untrusted |
| [`07_putting_the_guardrails_together.py`](chapter_13/07_putting_the_guardrails_together.py) | Putting the Guardrails Together |
| [`08_guardrail_policy.py`](chapter_13/08_guardrail_policy.py) | A Complete Guardrail Policy, Assembled |
| [`09_test_guardrails.py`](chapter_13/09_test_guardrails.py) | Testing Your Guardrails |
| [`10_logging_guardrail_decisions_for_audit.py`](chapter_13/10_logging_guardrail_decisions_for_audit.py) | Logging Guardrail Decisions for Audit |
| [`11_an_emergency_kill_switch.py`](chapter_13/11_an_emergency_kill_switch.py) | An Emergency Kill Switch |
| [`12_guardrails.py`](chapter_13/12_guardrails.py) | A Complete Guardrails Module, Assembled |
| [`13_a_guardrail_simulation_test_suite.py`](chapter_13/13_a_guardrail_simulation_test_suite.py) | A Guardrail Simulation Test Suite |
| [`14_a_complete_guarded_loop_fully_assembled.py`](chapter_13/14_a_complete_guarded_loop_fully_assembled.py) | A Complete Guarded Loop, Fully Assembled |
| [`15_troubleshooting_detect_repetition_never_fires_even.py`](chapter_13/15_troubleshooting_detect_repetition_never_fires_even.py) | Troubleshooting |
| [`16_troubleshooting_the_scope_check_almost_always.txt`](chapter_13/16_troubleshooting_the_scope_check_almost_always.txt) | Troubleshooting |

### Chapter 14: Deploying Your Agent as a Service

| File | Book section |
|---|---|
| [`01_from_script_to_service_the_shape_of_the_change.sh`](chapter_14/01_from_script_to_service_the_shape_of_the_change.sh) | From Script to Service: The Shape of the Change |
| [`02_main.py`](chapter_14/02_main.py) | A Background Task Model |
| [`03_implementing_the_approval_queue.py`](chapter_14/03_implementing_the_approval_queue.py) | Implementing the Approval Queue |
| [`04_running_as_a_systemd_service.sh`](chapter_14/04_running_as_a_systemd_service.sh) | Running as a systemd Service |
| [`05_running_as_a_systemd_service.service`](chapter_14/05_running_as_a_systemd_service.service) | Running as a systemd Service |
| [`06_running_as_a_systemd_service.sh`](chapter_14/06_running_as_a_systemd_service.sh) | Running as a systemd Service |
| [`07_putting_nginx_and_https_in_front_of_it.conf`](chapter_14/07_putting_nginx_and_https_in_front_of_it.conf) | Putting Nginx and HTTPS in Front of It |
| [`08_zero_downtime_deploys.py`](chapter_14/08_zero_downtime_deploys.py) | Zero-Downtime Deploys |
| [`09_safe_restart.sh`](chapter_14/09_safe_restart.sh) | Zero-Downtime Deploys |
| [`10_config.py`](chapter_14/10_config.py) | Environment-Based Configuration |
| [`11_staging-agent.service`](chapter_14/11_staging-agent.service) | A Staging Environment |
| [`12_logging_startup_configuration.py`](chapter_14/12_logging_startup_configuration.py) | Logging Startup Configuration |
| [`13_graceful_shutdown_for_in_flight_jobs.py`](chapter_14/13_graceful_shutdown_for_in_flight_jobs.py) | Graceful Shutdown for In-Flight Jobs |
| [`14_env.example`](chapter_14/14_env.example) | A Complete Environment File |
| [`15_service_dependencies.py`](chapter_14/15_service_dependencies.py) | Service Dependencies |
| [`16_smoke_test.sh`](chapter_14/16_smoke_test.sh) | A Smoke Test Suite |
| [`17_a_complete_systemd_unit_fully_annotated.service`](chapter_14/17_a_complete_systemd_unit_fully_annotated.service) | A Complete Systemd Unit, Fully Annotated |
| [`18_troubleshooting_a_submitted_goal_never_seems_to.sh`](chapter_14/18_troubleshooting_a_submitted_goal_never_seems_to.sh) | Troubleshooting |
| [`19_troubleshooting_nginx_returns_a_504_gateway.sh`](chapter_14/19_troubleshooting_nginx_returns_a_504_gateway.sh) | Troubleshooting |

### Chapter 15: Monitoring and Debugging Agent Behavior

| File | Book section |
|---|---|
| [`01_structured_trace_logging.py`](chapter_15/01_structured_trace_logging.py) | Structured Trace Logging |
| [`02_a_trace_viewer.py`](chapter_15/02_a_trace_viewer.py) | A Trace Viewer |
| [`03_metrics_worth_tracking.sql`](chapter_15/03_metrics_worth_tracking.sql) | Metrics Worth Tracking |
| [`04_metrics_worth_tracking.py`](chapter_15/04_metrics_worth_tracking.py) | Metrics Worth Tracking |
| [`05_metrics_worth_tracking.sh`](chapter_15/05_metrics_worth_tracking.sh) | Metrics Worth Tracking |
| [`06_detecting_silent_degradation.py`](chapter_15/06_detecting_silent_degradation.py) | Detecting Silent Degradation |
| [`07_a_health_endpoint_for_the_agent_service.py`](chapter_15/07_a_health_endpoint_for_the_agent_service.py) | A Health Endpoint for the Agent Service |
| [`08_a_simple_activity_dashboard.py`](chapter_15/08_a_simple_activity_dashboard.py) | A Simple Activity Dashboard |
| [`09_alerting_on_guardrail_triggers.py`](chapter_15/09_alerting_on_guardrail_triggers.py) | Alerting on Guardrail Triggers |
| [`10_correlating_traces_with_resource_usage.py`](chapter_15/10_correlating_traces_with_resource_usage.py) | Correlating Traces with Resource Usage |
| [`11_a_weekly_digest.py`](chapter_15/11_a_weekly_digest.py) | A Weekly Digest |
| [`12_exporting_metrics_for_external_analysis.py`](chapter_15/12_exporting_metrics_for_external_analysis.py) | Exporting Metrics for External Analysis |
| [`13_metrics.py`](chapter_15/13_metrics.py) | A Complete Metrics Module, Assembled |
| [`14_a_simple_sla_tracker.py`](chapter_15/14_a_simple_sla_tracker.py) | A Simple SLA Tracker |
| [`15_a_complete_dashboard_assembled.py`](chapter_15/15_a_complete_dashboard_assembled.py) | A Complete Dashboard, Assembled |
| [`16_troubleshooting_the_trace_log_grows_very_large.sh`](chapter_15/16_troubleshooting_the_trace_log_grows_very_large.sh) | Troubleshooting |
| [`17_troubleshooting_check_degradation_always_returns.sh`](chapter_15/17_troubleshooting_check_degradation_always_returns.sh) | Troubleshooting |

### Chapter 16: A Complete Project: A Personal Autonomous Assistant

| File | Book section |
|---|---|
| [`01_assembling_the_project_structure.txt`](chapter_16/01_assembling_the_project_structure.txt) | Assembling the Project Structure |
| [`02_a_realistic_end_to_end_example.sh`](chapter_16/02_a_realistic_end_to_end_example.sh) | A Realistic End-to-End Example |
| [`03_backup.sh`](chapter_16/03_backup.sh) | Backing Up an Agent, Not Just a Chatbot |
| [`04_backing_up_an_agent_not_just_a_chatbot.sh`](chapter_16/04_backing_up_an_agent_not_just_a_chatbot.sh) | Backing Up an Agent, Not Just a Chatbot |
| [`05_a_second_example_a_code_review_agent.py`](chapter_16/05_a_second_example_a_code_review_agent.py) | A Second Example: A Code Review Agent |
| [`06_a_third_example_a_home_inventory_agent.py`](chapter_16/06_a_third_example_a_home_inventory_agent.py) | A Third Example: A Home Inventory Agent |
| [`07_main.py`](chapter_16/07_main.py) | The Complete main.py, Assembled |
| [`08_test_full_system.py`](chapter_16/08_test_full_system.py) | A Complete Test Suite for the Whole Project |
| [`09_troubleshooting_the_end_to_end_example_fails.sh`](chapter_16/09_troubleshooting_the_end_to_end_example_fails.sh) | Troubleshooting |
| [`10_troubleshooting_restoring_from_backup_leaves_the.sh`](chapter_16/10_troubleshooting_restoring_from_backup_leaves_the.sh) | Troubleshooting |

### Appendix A: Command Reference

| File | Book section |
|---|---|
| [`01_chapter_2_vps_and_ollama.sh`](appendix_a/01_chapter_2_vps_and_ollama.sh) | Chapter 2 — VPS and Ollama |
| [`02_chapter_3_model_selection.sh`](appendix_a/02_chapter_3_model_selection.sh) | Chapter 3 — Model Selection |
| [`03_chapter_7_mcp_server.sh`](appendix_a/03_chapter_7_mcp_server.sh) | Chapter 7 — MCP Server |
| [`04_chapter_8_mcp_client.sh`](appendix_a/04_chapter_8_mcp_client.sh) | Chapter 8 — MCP Client |
| [`05_chapter_10_sandboxing.sh`](appendix_a/05_chapter_10_sandboxing.sh) | Chapter 10 — Sandboxing |
| [`06_chapter_14_deployment.sh`](appendix_a/06_chapter_14_deployment.sh) | Chapter 14 — Deployment |
| [`07_chapter_16_backups.sh`](appendix_a/07_chapter_16_backups.sh) | Chapter 16 — Backups |

### Appendix B: Reusable Code Patterns

| File | Book section |
|---|---|
| [`01_the_core_reasoning_loop_chapter_4.py`](appendix_b/01_the_core_reasoning_loop_chapter_4.py) | The Core Reasoning Loop (Chapter 4) |
| [`02_sandbox_path_resolution_chapter_10.py`](appendix_b/02_sandbox_path_resolution_chapter_10.py) | Sandbox Path Resolution (Chapter 10) |
| [`03_guardrail_policy_chapter_13.py`](appendix_b/03_guardrail_policy_chapter_13.py) | Guardrail Policy (Chapter 13) |
| [`04_database_schema_chapters_9_15.sql`](appendix_b/04_database_schema_chapters_9_15.sql) | Database Schema (Chapters 9, 15) |

### Appendix C: Master Troubleshooting Reference

| File | Book section |
|---|---|
| [`01_chapter_3_model_selection_the_model_responds_with.txt`](appendix_c/01_chapter_3_model_selection_the_model_responds_with.txt) | Chapter 3 — Model Selection |
| [`02_chapter_4_the_reasoning_loop_the_loop_runs_to_the.py`](appendix_c/02_chapter_4_the_reasoning_loop_the_loop_runs_to_the.py) | Chapter 4 — The Reasoning Loop |
| [`03_chapter_8_mcp_client_the_subprocess_connection.sh`](appendix_c/03_chapter_8_mcp_client_the_subprocess_connection.sh) | Chapter 8 — MCP Client |
| [`04_chapter_10_sandboxing_resolve_safe_path_rejects_a.py`](appendix_c/04_chapter_10_sandboxing_resolve_safe_path_rejects_a.py) | Chapter 10 — Sandboxing |
| [`05_chapter_14_deployment_nginx_returns_504_on_a_long.sh`](appendix_c/05_chapter_14_deployment_nginx_returns_504_on_a_long.sh) | Chapter 14 — Deployment |

## License and disclaimer

These examples are provided for readers of the book. Review every script before running it on your own server, especially the commands that use `sudo`, change the firewall or give the agent access to files and the shell.
