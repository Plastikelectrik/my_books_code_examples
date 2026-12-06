# Create Your Own AI Chatbot with Ollama on a VPS — Code Examples

Companion code for the book **Create Your Own AI Chatbot with Ollama on a VPS**, by Óscar Gómez Fernández.

This folder contains every code listing from the book (317 files), organised by chapter. Each file starts with the listing number inside its chapter, followed by the name of the section where it appears, so you can find it in the book easily.

## What you need

- A VPS running **Ubuntu 22.04/24.04 LTS** with at least 8 GB of RAM — see Chapter 2
- **Ollama** and a model such as `llama3.1:8b` — see Chapters 4 and 5
- **Python 3.10+** with a virtual environment (`python3 -m venv venv`) for the backend from Chapter 9 onwards
- A domain name for HTTPS with Nginx and Certbot — see Chapter 12

## How to use these files

1. Read the matching section in the book first: the text explains what each listing does and why.
2. Copy the file to your server, or clone this repository.
3. Replace placeholders such as `YOUR_SERVER_IP`, `chat.yourdomain.com` or the example passwords with your own values.
4. Shell files (`.sh`) hold the commands to type on the server; the ones that start with `#!/bin/bash` can be run with `bash script.sh`. Python files (`.py`) run with `python3 file.py` inside your virtual environment.

Some listings are short snippets that are meant to be added to a file from an earlier chapter, not run on their own. The text next to them in the book says where they belong.

| File type | Contents |
|---|---|
| `.sh` | Shell commands and scripts |
| `.py` | Python code (FastAPI backend, memory, RAG, tests) |
| `.js` | JavaScript for the web front end |
| `.sql` | SQLite schemas |
| `.service` | systemd units and overrides |
| `.conf` | Nginx configuration |
| `.json` | Example API responses |
| `Modelfile` | Ollama Modelfile |
| `.txt` / `.md` | Notes, sample output, troubleshooting tips and layouts |

## Contents

### Chapter 1: Why Host Your Own AI Chatbot

| File | Book section |
|---|---|
| [`01_troubleshooting_i_dont_have_a_credit_card_cant.sh`](chapter_01/01_troubleshooting_i_dont_have_a_credit_card_cant.sh) | Troubleshooting |
| [`02_troubleshooting_im_not_sure_my_use_case_actually.txt`](chapter_01/02_troubleshooting_im_not_sure_my_use_case_actually.txt) | Troubleshooting |

### Chapter 2: Choosing and Provisioning Your VPS

| File | Book section |
|---|---|
| [`01_provisioning_the_server.sh`](chapter_02/01_provisioning_the_server.sh) | Provisioning the Server |
| [`02_choosing_a_data_center_region_in_practice.sh`](chapter_02/02_choosing_a_data_center_region_in_practice.sh) | Choosing a Data Center Region in Practice |
| [`03_snapshots_before_risky_changes.txt`](chapter_02/03_snapshots_before_risky_changes.txt) | Snapshots Before Risky Changes |
| [`04_a_provisioning_checklist.txt`](chapter_02/04_a_provisioning_checklist.txt) | A Provisioning Checklist |
| [`05_troubleshooting_the_server_shows_as_active_but.sh`](chapter_02/05_troubleshooting_the_server_shows_as_active_but.sh) | Troubleshooting |
| [`06_troubleshooting_i_accidentally_chose_password.sh`](chapter_02/06_troubleshooting_i_accidentally_chose_password.sh) | Troubleshooting |
| [`07_troubleshooting_i_need_to_resize_the_server_later.txt`](chapter_02/07_troubleshooting_i_need_to_resize_the_server_later.txt) | Troubleshooting |

### Chapter 3: Linux Essentials: SSH, Users, and the Firewall

| File | Book section |
|---|---|
| [`01_connecting_for_the_first_time.sh`](chapter_03/01_connecting_for_the_first_time.sh) | Connecting for the First Time |
| [`02_how_ssh_keys_actually_work.sh`](chapter_03/02_how_ssh_keys_actually_work.sh) | How SSH Keys Actually Work |
| [`03_how_ssh_keys_actually_work.sh`](chapter_03/03_how_ssh_keys_actually_work.sh) | How SSH Keys Actually Work |
| [`04_creating_a_non_root_user.sh`](chapter_03/04_creating_a_non_root_user.sh) | Creating a Non-Root User |
| [`05_creating_a_non_root_user.sh`](chapter_03/05_creating_a_non_root_user.sh) | Creating a Non-Root User |
| [`06_creating_a_non_root_user.sh`](chapter_03/06_creating_a_non_root_user.sh) | Creating a Non-Root User |
| [`07_locking_down_ssh_itself.sh`](chapter_03/07_locking_down_ssh_itself.sh) | Locking Down SSH Itself |
| [`08_locking_down_ssh_itself.sh`](chapter_03/08_locking_down_ssh_itself.sh) | Locking Down SSH Itself |
| [`09_configuring_the_firewall.sh`](chapter_03/09_configuring_the_firewall.sh) | Configuring the Firewall |
| [`10_configuring_the_firewall.sh`](chapter_03/10_configuring_the_firewall.sh) | Configuring the Firewall |
| [`11_keeping_the_system_updated.sh`](chapter_03/11_keeping_the_system_updated.sh) | Keeping the System Updated |
| [`12_understanding_linux_file_permissions.sh`](chapter_03/12_understanding_linux_file_permissions.sh) | Understanding Linux File Permissions |
| [`13_understanding_linux_file_permissions.sh`](chapter_03/13_understanding_linux_file_permissions.sh) | Understanding Linux File Permissions |
| [`14_fail2ban_an_extra_layer_against_brute_force.sh`](chapter_03/14_fail2ban_an_extra_layer_against_brute_force.sh) | Fail2ban: An Extra Layer Against Brute Force |
| [`15_fail2ban_an_extra_layer_against_brute_force.sh`](chapter_03/15_fail2ban_an_extra_layer_against_brute_force.sh) | Fail2ban: An Extra Layer Against Brute Force |
| [`16_requiring_a_passphrase_for_sudo_more_often.sh`](chapter_03/16_requiring_a_passphrase_for_sudo_more_often.sh) | Requiring a Passphrase for sudo More Often |
| [`17_auditing_what_changed_on_your_server.sh`](chapter_03/17_auditing_what_changed_on_your_server.sh) | Auditing What Changed on Your Server |
| [`18_reviewing_sudo_history.sh`](chapter_03/18_reviewing_sudo_history.sh) | Reviewing sudo History |
| [`19_ssh_config_shortcuts_on_your_laptop.txt`](chapter_03/19_ssh_config_shortcuts_on_your_laptop.txt) | SSH Config Shortcuts on Your Laptop |
| [`20_ssh_config_shortcuts_on_your_laptop.sh`](chapter_03/20_ssh_config_shortcuts_on_your_laptop.sh) | SSH Config Shortcuts on Your Laptop |
| [`21_understanding_umask_and_default_permissions.sh`](chapter_03/21_understanding_umask_and_default_permissions.sh) | Understanding umask and Default Permissions |
| [`22_verify_hardening.sh`](chapter_03/22_verify_hardening.sh) | A Complete Hardening Verification Script |
| [`23_a_complete_hardening_verification_script.sh`](chapter_03/23_a_complete_hardening_verification_script.sh) | A Complete Hardening Verification Script |
| [`24_a_note_on_ip_allowlisting_for_ssh.sh`](chapter_03/24_a_note_on_ip_allowlisting_for_ssh.sh) | A Note on IP Allowlisting for SSH |
| [`25_troubleshooting_im_locked_out_after_disabling.txt`](chapter_03/25_troubleshooting_im_locked_out_after_disabling.txt) | Troubleshooting |
| [`26_troubleshooting_ufw_enable_warns_it_might_disrupt.txt`](chapter_03/26_troubleshooting_ufw_enable_warns_it_might_disrupt.txt) | Troubleshooting |
| [`27_troubleshooting_ssh_copy_id_isnt_available_common.sh`](chapter_03/27_troubleshooting_ssh_copy_id_isnt_available_common.sh) | Troubleshooting |

### Chapter 4: Installing Ollama

| File | Book section |
|---|---|
| [`01_running_the_install_script.sh`](chapter_04/01_running_the_install_script.sh) | Running the Install Script |
| [`02_confirming_the_installation.sh`](chapter_04/02_confirming_the_installation.sh) | Confirming the Installation |
| [`03_where_ollama_stores_model_files.sh`](chapter_04/03_where_ollama_stores_model_files.sh) | Where Ollama Stores Model Files |
| [`04_managing_the_ollama_service.sh`](chapter_04/04_managing_the_ollama_service.sh) | Managing the Ollama Service |
| [`05_managing_the_ollama_service.sh`](chapter_04/05_managing_the_ollama_service.sh) | Managing the Ollama Service |
| [`06_ollamas_environment_configuration_in_depth.sh`](chapter_04/06_ollamas_environment_configuration_in_depth.sh) | Ollama’s Environment Configuration in Depth |
| [`07_multiple_users_sharing_one_ollama_installation.sh`](chapter_04/07_multiple_users_sharing_one_ollama_installation.sh) | Multiple Users Sharing One Ollama Installation |
| [`08_understanding_the_model_manifest_format.sh`](chapter_04/08_understanding_the_model_manifest_format.sh) | Understanding the Model Manifest Format |
| [`09_storing_models_on_attached_storage.sh`](chapter_04/09_storing_models_on_attached_storage.sh) | Storing Models on Attached Storage |
| [`10_verify_ollama.sh`](chapter_04/10_verify_ollama.sh) | A Post-Install Verification Script |
| [`11_confirming_which_ollama_version_introduced_a.sh`](chapter_04/11_confirming_which_ollama_version_introduced_a.sh) | Confirming Which Ollama Version Introduced a Feature |
| [`12_confirming_ollama_survives_a_reboot.sh`](chapter_04/12_confirming_ollama_survives_a_reboot.sh) | Confirming Ollama Survives a Reboot |
| [`13_troubleshooting_systemctl_status_ollama_shows.sh`](chapter_04/13_troubleshooting_systemctl_status_ollama_shows.sh) | Troubleshooting |
| [`14_troubleshooting_the_install_script_fails_with_a.sh`](chapter_04/14_troubleshooting_the_install_script_fails_with_a.sh) | Troubleshooting |
| [`15_troubleshooting_df_h_shows_very_little_free_disk.sh`](chapter_04/15_troubleshooting_df_h_shows_very_little_free_disk.sh) | Troubleshooting |

### Chapter 5: Running and Talking to Your First Model

| File | Book section |
|---|---|
| [`01_choosing_a_first_model.sh`](chapter_05/01_choosing_a_first_model.sh) | Choosing a First Model |
| [`02_your_first_generation.sh`](chapter_05/02_your_first_generation.sh) | Your First Generation |
| [`03_your_first_generation.txt`](chapter_05/03_your_first_generation.txt) | Your First Generation |
| [`04_understanding_what_just_happened.sh`](chapter_05/04_understanding_what_just_happened.sh) | Understanding What Just Happened |
| [`05_managing_downloaded_models.sh`](chapter_05/05_managing_downloaded_models.sh) | Managing Downloaded Models |
| [`06_a_second_model_for_comparison.sh`](chapter_05/06_a_second_model_for_comparison.sh) | A Second Model for Comparison |
| [`07_setting_a_system_prompt.txt`](chapter_05/07_setting_a_system_prompt.txt) | Setting a System Prompt |
| [`08_Modelfile`](chapter_05/08_Modelfile) | Customizing a Model with a Modelfile |
| [`09_customizing_a_model_with_a_modelfile.sh`](chapter_05/09_customizing_a_model_with_a_modelfile.sh) | Customizing a Model with a Modelfile |
| [`10_compare_models.py`](chapter_05/10_compare_models.py) | Benchmarking Models Objectively |
| [`11_useful_interactive_mode_shortcuts.txt`](chapter_05/11_useful_interactive_mode_shortcuts.txt) | Useful Interactive Mode Shortcuts |
| [`12_piping_and_scripting_ollama_from_the_shell.sh`](chapter_05/12_piping_and_scripting_ollama_from_the_shell.sh) | Piping and Scripting Ollama from the Shell |
| [`13_understanding_temperature_and_top_p.txt`](chapter_05/13_understanding_temperature_and_top_p.txt) | Understanding Temperature and Top-P |
| [`14_understanding_stop_sequences.txt`](chapter_05/14_understanding_stop_sequences.txt) | Understanding Stop Sequences |
| [`15_batch.py`](chapter_05/15_batch.py) | Batch Processing Multiple Prompts |
| [`16_troubleshooting_ollama_pull_hangs_or_fails_partway.sh`](chapter_05/16_troubleshooting_ollama_pull_hangs_or_fails_partway.sh) | Troubleshooting |
| [`17_troubleshooting_the_model_responds_extremely.sh`](chapter_05/17_troubleshooting_the_model_responds_extremely.sh) | Troubleshooting |
| [`18_troubleshooting_ollama_run_reports_model_not_found.sh`](chapter_05/18_troubleshooting_ollama_run_reports_model_not_found.sh) | Troubleshooting |

### Chapter 6: Understanding Models, Quantization, and Hardware Limits

| File | Book section |
|---|---|
| [`01_quantization_trading_precision_for_size.sh`](chapter_06/01_quantization_trading_precision_for_size.sh) | Quantization: Trading Precision for Size |
| [`02_context_window_how_much_the_model_can_remember_at.sh`](chapter_06/02_context_window_how_much_the_model_can_remember_at.sh) | Context Window: How Much the Model Can "Remember" at Once |
| [`03_time_to_first_token_a_second_speed_metric.py`](chapter_06/03_time_to_first_token_a_second_speed_metric.py) | Time to First Token: A Second Speed Metric |
| [`04_sizing.py`](chapter_06/04_sizing.py) | A Sizing Calculator Script |
| [`05_a_sizing_calculator_script.sh`](chapter_06/05_a_sizing_calculator_script.sh) | A Sizing Calculator Script |
| [`06_troubleshooting_ollama_show_doesnt_list_a_context.sh`](chapter_06/06_troubleshooting_ollama_show_doesnt_list_a_context.sh) | Troubleshooting |
| [`07_troubleshooting_i_want_to_know_exactly_how_much.sh`](chapter_06/07_troubleshooting_i_want_to_know_exactly_how_much.sh) | Troubleshooting |
| [`08_troubleshooting_a_larger_model_i_tried_causes_the.sh`](chapter_06/08_troubleshooting_a_larger_model_i_tried_causes_the.sh) | Troubleshooting |

### Chapter 7: Open WebUI: A Real Chat Interface

| File | Book section |
|---|---|
| [`01_installing_docker.sh`](chapter_07/01_installing_docker.sh) | Installing Docker |
| [`02_installing_docker.sh`](chapter_07/02_installing_docker.sh) | Installing Docker |
| [`03_running_open_webui.sh`](chapter_07/03_running_open_webui.sh) | Running Open WebUI |
| [`04_running_open_webui.sh`](chapter_07/04_running_open_webui.sh) | Running Open WebUI |
| [`05_reaching_open_webui_from_your_browser.sh`](chapter_07/05_reaching_open_webui_from_your_browser.sh) | Reaching Open WebUI From Your Browser |
| [`06_troubleshooting_container_issues_beyond_the_basics.sh`](chapter_07/06_troubleshooting_container_issues_beyond_the_basics.sh) | Troubleshooting Container Issues Beyond the Basics |
| [`07_verify_webui.sh`](chapter_07/07_verify_webui.sh) | A Health-Check Script for Open WebUI |
| [`08_troubleshooting_docker_ps_shows_the_container.sh`](chapter_07/08_troubleshooting_docker_ps_shows_the_container.sh) | Troubleshooting |
| [`09_troubleshooting_the_browser_cant_reach.sh`](chapter_07/09_troubleshooting_the_browser_cant_reach.sh) | Troubleshooting |
| [`10_troubleshooting_the_model_dropdown_in_open_webui.sh`](chapter_07/10_troubleshooting_the_model_dropdown_in_open_webui.sh) | Troubleshooting |

### Chapter 8: The Ollama REST API

| File | Book section |
|---|---|
| [`01_confirming_the_api_is_reachable.sh`](chapter_08/01_confirming_the_api_is_reachable.sh) | Confirming the API Is Reachable |
| [`02_confirming_the_api_is_reachable.json`](chapter_08/02_confirming_the_api_is_reachable.json) | Confirming the API Is Reachable |
| [`03_generating_text_with_apigenerate.sh`](chapter_08/03_generating_text_with_apigenerate.sh) | Generating Text with /api/generate |
| [`04_generating_text_with_apigenerate.txt`](chapter_08/04_generating_text_with_apigenerate.txt) | Generating Text with /api/generate |
| [`05_streaming_responses.sh`](chapter_08/05_streaming_responses.sh) | Streaming Responses |
| [`06_streaming_responses.txt`](chapter_08/06_streaming_responses.txt) | Streaming Responses |
| [`07_chat_vs_generate_two_related_endpoints.sh`](chapter_08/07_chat_vs_generate_two_related_endpoints.sh) | Chat vs. Generate: Two Related Endpoints |
| [`08_chat_vs_generate_two_related_endpoints.txt`](chapter_08/08_chat_vs_generate_two_related_endpoints.txt) | Chat vs. Generate: Two Related Endpoints |
| [`09_calling_the_api_from_python.py`](chapter_08/09_calling_the_api_from_python.py) | Calling the API from Python |
| [`10_calling_the_api_from_python.sh`](chapter_08/10_calling_the_api_from_python.sh) | Calling the API from Python |
| [`11_understanding_error_responses.sh`](chapter_08/11_understanding_error_responses.sh) | Understanding Error Responses |
| [`12_mini_chat.py`](chapter_08/12_mini_chat.py) | Building a Simple CLI Chat Client |
| [`13_building_a_simple_cli_chat_client.sh`](chapter_08/13_building_a_simple_cli_chat_client.sh) | Building a Simple CLI Chat Client |
| [`14_structured_output_with_function_calling_style.sh`](chapter_08/14_structured_output_with_function_calling_style.sh) | Structured Output with Function-Calling Style Prompts |
| [`15_version_pinning_models_for_reproducibility.sh`](chapter_08/15_version_pinning_models_for_reproducibility.sh) | Version-Pinning Models for Reproducibility |
| [`16_comparing_clients_curl_python_and_javascript.js`](chapter_08/16_comparing_clients_curl_python_and_javascript.js) | Comparing Clients: curl, Python, and JavaScript |
| [`17_ollama_client.py`](chapter_08/17_ollama_client.py) | A Small Reusable API Wrapper |
| [`18_a_small_reusable_api_wrapper.py`](chapter_08/18_a_small_reusable_api_wrapper.py) | A Small Reusable API Wrapper |
| [`19_reading_the_full_apichat_response_shape.json`](chapter_08/19_reading_the_full_apichat_response_shape.json) | Reading the Full /api/chat Response Shape |
| [`20_troubleshooting_curl_returns_connection_refused_on.sh`](chapter_08/20_troubleshooting_curl_returns_connection_refused_on.sh) | Troubleshooting |
| [`21_troubleshooting_the_json_body_in_a_curl_command.sh`](chapter_08/21_troubleshooting_the_json_body_in_a_curl_command.sh) | Troubleshooting |
| [`22_troubleshooting_pythons_requests_library_isnt.sh`](chapter_08/22_troubleshooting_pythons_requests_library_isnt.sh) | Troubleshooting |

### Chapter 9: Building a Custom Chatbot Backend in Python

| File | Book section |
|---|---|
| [`01_setting_up_the_python_environment.sh`](chapter_09/01_setting_up_the_python_environment.sh) | Setting Up the Python Environment |
| [`02_main.py`](chapter_09/02_main.py) | A Minimal Working Backend |
| [`03_a_minimal_working_backend.sh`](chapter_09/03_a_minimal_working_backend.sh) | A Minimal Working Backend |
| [`04_a_minimal_working_backend.sh`](chapter_09/04_a_minimal_working_backend.sh) | A Minimal Working Backend |
| [`05_adding_streaming_support.py`](chapter_09/05_adding_streaming_support.py) | Adding Streaming Support |
| [`06_adding_streaming_support.sh`](chapter_09/06_adding_streaming_support.sh) | Adding Streaming Support |
| [`07_error_handling_that_actually_helps.py`](chapter_09/07_error_handling_that_actually_helps.py) | Error Handling That Actually Helps |
| [`08_serving_a_minimal_frontend.js`](chapter_09/08_serving_a_minimal_frontend.js) | Serving a Minimal Frontend |
| [`09_serving_a_minimal_frontend.py`](chapter_09/09_serving_a_minimal_frontend.py) | Serving a Minimal Frontend |
| [`10_structuring_a_larger_project.txt`](chapter_09/10_structuring_a_larger_project.txt) | Structuring a Larger Project |
| [`11_automated_testing_for_your_backend.sh`](chapter_09/11_automated_testing_for_your_backend.sh) | Automated Testing for Your Backend |
| [`12_test_main.py`](chapter_09/12_test_main.py) | Automated Testing for Your Backend |
| [`13_automated_testing_for_your_backend.sh`](chapter_09/13_automated_testing_for_your_backend.sh) | Automated Testing for Your Backend |
| [`14_config.py`](chapter_09/14_config.py) | Environment-Based Configuration |
| [`15_versioning_your_api.py`](chapter_09/15_versioning_your_api.py) | Versioning Your API |
| [`16_dependency_injection_for_testability.py`](chapter_09/16_dependency_injection_for_testability.py) | Dependency Injection for Testability |
| [`17_dependency_injection_for_testability.py`](chapter_09/17_dependency_injection_for_testability.py) | Dependency Injection for Testability |
| [`18_concurrent_requests_to_the_same_conversation.py`](chapter_09/18_concurrent_requests_to_the_same_conversation.py) | Concurrent Requests to the Same Conversation |
| [`19_cors_in_production.txt`](chapter_09/19_cors_in_production.txt) | CORS in Production |
| [`20_automatic_api_documentation.txt`](chapter_09/20_automatic_api_documentation.txt) | Automatic API Documentation |
| [`21_a_complete_requirementstxt.sh`](chapter_09/21_a_complete_requirementstxt.sh) | A Complete requirements.txt |
| [`22_a_complete_requirementstxt.sh`](chapter_09/22_a_complete_requirementstxt.sh) | A Complete requirements.txt |
| [`23_routes_chat.py`](chapter_09/23_routes_chat.py) | Keeping main.py Readable as It Grows |
| [`24_keeping_mainpy_readable_as_it_grows.py`](chapter_09/24_keeping_mainpy_readable_as_it_grows.py) | Keeping main.py Readable as It Grows |
| [`25_a_note_on_code_style_consistency.sh`](chapter_09/25_a_note_on_code_style_consistency.sh) | A Note on Code Style Consistency |
| [`26_troubleshooting_uvicorn_command_not_found.sh`](chapter_09/26_troubleshooting_uvicorn_command_not_found.sh) | Troubleshooting |
| [`27_troubleshooting_the_chat_endpoint_hangs.sh`](chapter_09/27_troubleshooting_the_chat_endpoint_hangs.sh) | Troubleshooting |
| [`28_troubleshooting_cors_errors_appear_in_the_browser.py`](chapter_09/28_troubleshooting_cors_errors_appear_in_the_browser.py) | Troubleshooting |

### Chapter 10: Giving Your Chatbot Memory

| File | Book section |
|---|---|
| [`01_schema.sql`](chapter_10/01_schema.sql) | Designing the Schema |
| [`02_db.py`](chapter_10/02_db.py) | A Database Module |
| [`03_wiring_memory_into_the_backend.py`](chapter_10/03_wiring_memory_into_the_backend.py) | Wiring Memory Into the Backend |
| [`04_wiring_memory_into_the_backend.sh`](chapter_10/04_wiring_memory_into_the_backend.sh) | Wiring Memory Into the Backend |
| [`05_the_context_window_problem.py`](chapter_10/05_the_context_window_problem.py) | The Context Window Problem |
| [`06_exporting_and_searching_conversation_history.py`](chapter_10/06_exporting_and_searching_conversation_history.py) | Exporting and Searching Conversation History |
| [`07_exporting_and_searching_conversation_history.py`](chapter_10/07_exporting_and_searching_conversation_history.py) | Exporting and Searching Conversation History |
| [`08_handling_multiple_concurrent_conversations.sh`](chapter_10/08_handling_multiple_concurrent_conversations.sh) | Handling Multiple Concurrent Conversations |
| [`09_automatically_titling_conversations.py`](chapter_10/09_automatically_titling_conversations.py) | Automatically Titling Conversations |
| [`10_soft_deleting_conversations.sql`](chapter_10/10_soft_deleting_conversations.sql) | Soft-Deleting Conversations |
| [`11_soft_deleting_conversations.py`](chapter_10/11_soft_deleting_conversations.py) | Soft-Deleting Conversations |
| [`12_pinning_important_messages.sql`](chapter_10/12_pinning_important_messages.sql) | Pinning Important Messages |
| [`13_pinning_important_messages.py`](chapter_10/13_pinning_important_messages.py) | Pinning Important Messages |
| [`14_tagging_conversations_for_organization.sql`](chapter_10/14_tagging_conversations_for_organization.sql) | Tagging Conversations for Organization |
| [`15_tagging_conversations_for_organization.py`](chapter_10/15_tagging_conversations_for_organization.py) | Tagging Conversations for Organization |
| [`16_migrating_open_webui_history_into_your_own.sh`](chapter_10/16_migrating_open_webui_history_into_your_own.sh) | Migrating Open WebUI History Into Your Own Database |
| [`17_measuring_database_growth_over_time.sh`](chapter_10/17_measuring_database_growth_over_time.sh) | Measuring Database Growth Over Time |
| [`18_a_conversation_archiving_strategy.py`](chapter_10/18_a_conversation_archiving_strategy.py) | A Conversation Archiving Strategy |
| [`19_export_all.py`](chapter_10/19_export_all.py) | A Data Export Script |
| [`20_choosing_a_retention_policy_for_conversation.py`](chapter_10/20_choosing_a_retention_policy_for_conversation.py) | Choosing a Retention Policy for Conversation History |
| [`21_a_note_on_database_file_location.sh`](chapter_10/21_a_note_on_database_file_location.sh) | A Note on Database File Location |
| [`22_troubleshooting_database_is_locked_errors_under.txt`](chapter_10/22_troubleshooting_database_is_locked_errors_under.txt) | Troubleshooting |
| [`23_troubleshooting_conversation_id_is_none_and_a_new.txt`](chapter_10/23_troubleshooting_conversation_id_is_none_and_a_new.txt) | Troubleshooting |
| [`24_troubleshooting_old_messages_i_expect_to_see_are.sh`](chapter_10/24_troubleshooting_old_messages_i_expect_to_see_are.sh) | Troubleshooting |

### Chapter 11: Retrieval-Augmented Generation: Chatting With Your Own Documents

| File | Book section |
|---|---|
| [`01_how_rag_actually_works.sh`](chapter_11/01_how_rag_actually_works.sh) | How RAG Actually Works |
| [`02_chunking.py`](chapter_11/02_chunking.py) | Chunking Documents |
| [`03_building_the_embedding_store.sql`](chapter_11/03_building_the_embedding_store.sql) | Building the Embedding Store |
| [`04_rag.py`](chapter_11/04_rag.py) | Building the Embedding Store |
| [`05_searching_by_similarity.py`](chapter_11/05_searching_by_similarity.py) | Searching by Similarity |
| [`06_wiring_rag_into_the_chat_endpoint.py`](chapter_11/06_wiring_rag_into_the_chat_endpoint.py) | Wiring RAG Into the Chat Endpoint |
| [`07_loading_a_document.py`](chapter_11/07_loading_a_document.py) | Loading a Document |
| [`08_loading_a_document.sh`](chapter_11/08_loading_a_document.sh) | Loading a Document |
| [`09_improving_retrieval_quality.py`](chapter_11/09_improving_retrieval_quality.py) | Improving Retrieval Quality |
| [`10_re_ranking_a_second_more_precise_pass.py`](chapter_11/10_re_ranking_a_second_more_precise_pass.py) | Re-Ranking: A Second, More Precise Pass |
| [`11_supporting_multiple_file_types.sh`](chapter_11/11_supporting_multiple_file_types.sh) | Supporting Multiple File Types |
| [`12_supporting_multiple_file_types.py`](chapter_11/12_supporting_multiple_file_types.py) | Supporting Multiple File Types |
| [`13_keeping_the_index_up_to_date.py`](chapter_11/13_keeping_the_index_up_to_date.py) | Keeping the Index Up to Date |
| [`14_eval_rag.py`](chapter_11/14_eval_rag.py) | Measuring Retrieval Quality with a Test Set |
| [`15_combining_rag_with_conversation_memory.py`](chapter_11/15_combining_rag_with_conversation_memory.py) | Combining RAG with Conversation Memory |
| [`16_bulk_import.py`](chapter_11/16_bulk_import.py) | A Bulk Document Import Script |
| [`17_troubleshooting_apiembeddings_returns_an_error.sh`](chapter_11/17_troubleshooting_apiembeddings_returns_an_error.sh) | Troubleshooting |
| [`18_troubleshooting_search_results_seem_irrelevant_to.sh`](chapter_11/18_troubleshooting_search_results_seem_irrelevant_to.sh) | Troubleshooting |
| [`19_troubleshooting_uploading_a_large_document_times.txt`](chapter_11/19_troubleshooting_uploading_a_large_document_times.txt) | Troubleshooting |

### Chapter 12: Putting a Domain and HTTPS in Front of Your Chatbot

| File | Book section |
|---|---|
| [`01_pointing_a_domain_at_your_server.sh`](chapter_12/01_pointing_a_domain_at_your_server.sh) | Pointing a Domain at Your Server |
| [`02_installing_nginx.sh`](chapter_12/02_installing_nginx.sh) | Installing Nginx |
| [`03_configuring_a_reverse_proxy.sh`](chapter_12/03_configuring_a_reverse_proxy.sh) | Configuring a Reverse Proxy |
| [`04_configuring_a_reverse_proxy.conf`](chapter_12/04_configuring_a_reverse_proxy.conf) | Configuring a Reverse Proxy |
| [`05_configuring_a_reverse_proxy.sh`](chapter_12/05_configuring_a_reverse_proxy.sh) | Configuring a Reverse Proxy |
| [`06_adding_https_with_lets_encrypt.sh`](chapter_12/06_adding_https_with_lets_encrypt.sh) | Adding HTTPS with Let’s Encrypt |
| [`07_adding_https_with_lets_encrypt.sh`](chapter_12/07_adding_https_with_lets_encrypt.sh) | Adding HTTPS with Let’s Encrypt |
| [`08_automatic_renewal.sh`](chapter_12/08_automatic_renewal.sh) | Automatic Renewal |
| [`09_updating_the_firewall_confirming_not_changing.sh`](chapter_12/09_updating_the_firewall_confirming_not_changing.sh) | Updating the Firewall (Confirming, Not Changing) |
| [`10_serving_multiple_subdomains_for_multiple_services.conf`](chapter_12/10_serving_multiple_subdomains_for_multiple_services.conf) | Serving Multiple Subdomains for Multiple Services |
| [`11_serving_multiple_subdomains_for_multiple_services.sh`](chapter_12/11_serving_multiple_subdomains_for_multiple_services.sh) | Serving Multiple Subdomains for Multiple Services |
| [`12_basic_rate_limiting_at_the_nginx_layer.conf`](chapter_12/12_basic_rate_limiting_at_the_nginx_layer.conf) | Basic Rate Limiting at the Nginx Layer |
| [`13_redirecting_www_to_the_bare_domain.conf`](chapter_12/13_redirecting_www_to_the_bare_domain.conf) | Redirecting www to the Bare Domain |
| [`14_security_headers_worth_adding.conf`](chapter_12/14_security_headers_worth_adding.conf) | Security Headers Worth Adding |
| [`15_a_staging_subdomain.txt`](chapter_12/15_a_staging_subdomain.txt) | A Staging Subdomain |
| [`16_testing_nginx_changes_safely.sh`](chapter_12/16_testing_nginx_changes_safely.sh) | Testing Nginx Changes Safely |
| [`17_what_happens_when_certificate_renewal_fails.sh`](chapter_12/17_what_happens_when_certificate_renewal_fails.sh) | What Happens When Certificate Renewal Fails |
| [`18_tls_versions_and_why_they_matter.sh`](chapter_12/18_tls_versions_and_why_they_matter.sh) | TLS Versions and Why They Matter |
| [`19_preflight.sh`](chapter_12/19_preflight.sh) | A Pre-Flight Script Before Going Live |
| [`20_troubleshooting_certbot_fails_with_a_domain.sh`](chapter_12/20_troubleshooting_certbot_fails_with_a_domain.sh) | Troubleshooting |
| [`21_troubleshooting_nginx_shows_502_bad_gateway.sh`](chapter_12/21_troubleshooting_nginx_shows_502_bad_gateway.sh) | Troubleshooting |
| [`22_troubleshooting_streaming_responses_arrive_all_at.sh`](chapter_12/22_troubleshooting_streaming_responses_arrive_all_at.sh) | Troubleshooting |

### Chapter 13: Authentication and Access Control

| File | Book section |
|---|---|
| [`01_storing_passwords_correctly.sh`](chapter_13/01_storing_passwords_correctly.sh) | Storing Passwords Correctly |
| [`02_auth.py`](chapter_13/02_auth.py) | Storing Passwords Correctly |
| [`03_storing_passwords_correctly.sql`](chapter_13/03_storing_passwords_correctly.sql) | Storing Passwords Correctly |
| [`04_create_user.py`](chapter_13/04_create_user.py) | Storing Passwords Correctly |
| [`05_storing_passwords_correctly.sh`](chapter_13/05_storing_passwords_correctly.sh) | Storing Passwords Correctly |
| [`06_issuing_session_tokens_with_jwt.py`](chapter_13/06_issuing_session_tokens_with_jwt.py) | Issuing Session Tokens with JWT |
| [`07_a_login_endpoint.py`](chapter_13/07_a_login_endpoint.py) | A Login Endpoint |
| [`08_protecting_endpoints.py`](chapter_13/08_protecting_endpoints.py) | Protecting Endpoints |
| [`09_protecting_endpoints.sh`](chapter_13/09_protecting_endpoints.sh) | Protecting Endpoints |
| [`10_a_minimal_login_page.js`](chapter_13/10_a_minimal_login_page.js) | A Minimal Login Page |
| [`11_rate_limiting_as_a_second_layer.py`](chapter_13/11_rate_limiting_as_a_second_layer.py) | Rate Limiting as a Second Layer |
| [`12_reset_password.py`](chapter_13/12_reset_password.py) | Password Reset and Account Recovery |
| [`13_auditing_login_activity.sql`](chapter_13/13_auditing_login_activity.sql) | Auditing Login Activity |
| [`14_auditing_login_activity.py`](chapter_13/14_auditing_login_activity.py) | Auditing Login Activity |
| [`15_auditing_login_activity.sh`](chapter_13/15_auditing_login_activity.sh) | Auditing Login Activity |
| [`16_revoking_a_session_early.sql`](chapter_13/16_revoking_a_session_early.sql) | Revoking a Session Early |
| [`17_two_factor_authentication_for_the_chatbot.sh`](chapter_13/17_two_factor_authentication_for_the_chatbot.sh) | Two-Factor Authentication for the Chatbot |
| [`18_two_factor_authentication_for_the_chatbot.py`](chapter_13/18_two_factor_authentication_for_the_chatbot.py) | Two-Factor Authentication for the Chatbot |
| [`19_role_based_access_for_the_future.sql`](chapter_13/19_role_based_access_for_the_future.sql) | Role-Based Access for the Future |
| [`20_role_based_access_for_the_future.py`](chapter_13/20_role_based_access_for_the_future.py) | Role-Based Access for the Future |
| [`21_logging_out_cleanly.js`](chapter_13/21_logging_out_cleanly.js) | Logging Out Cleanly |
| [`22_manage_users.py`](chapter_13/22_manage_users.py) | A Simple User Management CLI |
| [`23_a_simple_user_management_cli.sh`](chapter_13/23_a_simple_user_management_cli.sh) | A Simple User Management CLI |
| [`24_troubleshooting_every_request_returns_401_even.txt`](chapter_13/24_troubleshooting_every_request_returns_401_even.txt) | Troubleshooting |
| [`25_troubleshooting_create_userpy_fails_with_unique.sh`](chapter_13/25_troubleshooting_create_userpy_fails_with_unique.sh) | Troubleshooting |
| [`26_troubleshooting_tokens_stop_working_after_every.txt`](chapter_13/26_troubleshooting_tokens_stop_working_after_every.txt) | Troubleshooting |

### Chapter 14: Performance Tuning and Resource Management

| File | Book section |
|---|---|
| [`01_running_the_backend_as_a_systemd_service.sh`](chapter_14/01_running_the_backend_as_a_systemd_service.sh) | Running the Backend as a systemd Service |
| [`02_running_the_backend_as_a_systemd_service.service`](chapter_14/02_running_the_backend_as_a_systemd_service.service) | Running the Backend as a systemd Service |
| [`03_running_the_backend_as_a_systemd_service.sh`](chapter_14/03_running_the_backend_as_a_systemd_service.sh) | Running the Backend as a systemd Service |
| [`04_ollamas_own_concurrency_settings.sh`](chapter_14/04_ollamas_own_concurrency_settings.sh) | Ollama's Own Concurrency Settings |
| [`05_ollamas_own_concurrency_settings.service`](chapter_14/05_ollamas_own_concurrency_settings.service) | Ollama's Own Concurrency Settings |
| [`06_ollamas_own_concurrency_settings.sh`](chapter_14/06_ollamas_own_concurrency_settings.sh) | Ollama's Own Concurrency Settings |
| [`07_keeping_the_model_loaded.txt`](chapter_14/07_keeping_the_model_loaded.txt) | Keeping the Model Loaded |
| [`08_benchmark.py`](chapter_14/08_benchmark.py) | Measuring Response Time |
| [`09_cpu_thread_tuning.sh`](chapter_14/09_cpu_thread_tuning.sh) | CPU Thread Tuning |
| [`10_cpu_thread_tuning.service`](chapter_14/10_cpu_thread_tuning.service) | CPU Thread Tuning |
| [`11_setting_memory_limits.sh`](chapter_14/11_setting_memory_limits.sh) | Setting Memory Limits |
| [`12_setting_memory_limits.service`](chapter_14/12_setting_memory_limits.service) | Setting Memory Limits |
| [`13_swap_space_as_a_safety_net.sh`](chapter_14/13_swap_space_as_a_safety_net.sh) | Swap Space as a Safety Net |
| [`14_swap_space_as_a_safety_net.sh`](chapter_14/14_swap_space_as_a_safety_net.sh) | Swap Space as a Safety Net |
| [`15_profiling_where_time_actually_goes.py`](chapter_14/15_profiling_where_time_actually_goes.py) | Profiling Where Time Actually Goes |
| [`16_graceful_shutdown.py`](chapter_14/16_graceful_shutdown.py) | Graceful Shutdown |
| [`17_load_testing_before_you_trust_the_numbers.py`](chapter_14/17_load_testing_before_you_trust_the_numbers.py) | Load Testing Before You Trust the Numbers |
| [`18_connection_pooling_to_ollama.py`](chapter_14/18_connection_pooling_to_ollama.py) | Connection Pooling to Ollama |
| [`19_understanding_systemd_resource_accounting.sh`](chapter_14/19_understanding_systemd_resource_accounting.sh) | Understanding systemd Resource Accounting |
| [`20_documenting_your_own_benchmark_results.sh`](chapter_14/20_documenting_your_own_benchmark_results.sh) | Documenting Your Own Benchmark Results |
| [`21_troubleshooting_systemctl_start_chatbot_fails.sh`](chapter_14/21_troubleshooting_systemctl_start_chatbot_fails.sh) | Troubleshooting |
| [`22_troubleshooting_response_times_are_inconsistent.sh`](chapter_14/22_troubleshooting_response_times_are_inconsistent.sh) | Troubleshooting |
| [`23_troubleshooting_environment_variables_set_with.sh`](chapter_14/23_troubleshooting_environment_variables_set_with.sh) | Troubleshooting |

### Chapter 15: Monitoring, Logging, and Keeping It Running

| File | Book section |
|---|---|
| [`01_systemd_and_journald_logs_you_already_have.sh`](chapter_15/01_systemd_and_journald_logs_you_already_have.sh) | systemd and journald: Logs You Already Have |
| [`02_structured_logging_in_your_backend.py`](chapter_15/02_structured_logging_in_your_backend.py) | Structured Logging in Your Backend |
| [`03_structured_logging_in_your_backend.py`](chapter_15/03_structured_logging_in_your_backend.py) | Structured Logging in Your Backend |
| [`04_a_health_check_endpoint.py`](chapter_15/04_a_health_check_endpoint.py) | A Health Check Endpoint |
| [`05_a_health_check_endpoint.sh`](chapter_15/05_a_health_check_endpoint.sh) | A Health Check Endpoint |
| [`06_healthcheck.sh`](chapter_15/06_healthcheck.sh) | Automated External Checks |
| [`07_automated_external_checks.sh`](chapter_15/07_automated_external_checks.sh) | Automated External Checks |
| [`08_diskcheck.sh`](chapter_15/08_diskcheck.sh) | Watching Disk Space |
| [`09_watching_disk_space.sh`](chapter_15/09_watching_disk_space.sh) | Watching Disk Space |
| [`10_reading_nginx_access_logs.sh`](chapter_15/10_reading_nginx_access_logs.sh) | Reading Nginx Access Logs |
| [`11_a_simple_status_dashboard.py`](chapter_15/11_a_simple_status_dashboard.py) | A Simple Status Dashboard |
| [`12_alerting_beyond_a_log_file.sh`](chapter_15/12_alerting_beyond_a_log_file.sh) | Alerting Beyond a Log File |
| [`13_log_rotation.sh`](chapter_15/13_log_rotation.sh) | Log Rotation |
| [`14_log_rotation.txt`](chapter_15/14_log_rotation.txt) | Log Rotation |
| [`15_correlating_errors_across_services.sh`](chapter_15/15_correlating_errors_across_services.sh) | Correlating Errors Across Services |
| [`16_weekly_report.py`](chapter_15/16_weekly_report.py) | A Weekly Summary Report |
| [`17_correlation_ids_for_tracing_a_single_request.py`](chapter_15/17_correlation_ids_for_tracing_a_single_request.py) | Correlation IDs for Tracing a Single Request |
| [`18_setup_monitoring.sh`](chapter_15/18_setup_monitoring.sh) | A Complete Monitoring Setup Script |
| [`19_distinguishing_alerts_from_noise.sh`](chapter_15/19_distinguishing_alerts_from_noise.sh) | Distinguishing Alerts From Noise |
| [`20_troubleshooting_the_cron_health_check_never_seems.sh`](chapter_15/20_troubleshooting_the_cron_health_check_never_seems.sh) | Troubleshooting |
| [`21_troubleshooting_health_reports_database_error_but.sh`](chapter_15/21_troubleshooting_health_reports_database_error_but.sh) | Troubleshooting |
| [`22_troubleshooting_logs_are_filling_up_disk_space.sh`](chapter_15/22_troubleshooting_logs_are_filling_up_disk_space.sh) | Troubleshooting |

### Chapter 16: Backups, Updates, and the Final Project

| File | Book section |
|---|---|
| [`01_backup.sh`](chapter_16/01_backup.sh) | A Backup Script |
| [`02_a_backup_script.sh`](chapter_16/02_a_backup_script.sh) | A Backup Script |
| [`03_automating_and_offloading_backups.sh`](chapter_16/03_automating_and_offloading_backups.sh) | Automating and Offloading Backups |
| [`04_automating_and_offloading_backups.sh`](chapter_16/04_automating_and_offloading_backups.sh) | Automating and Offloading Backups |
| [`05_restoring_from_a_backup.sh`](chapter_16/05_restoring_from_a_backup.sh) | Restoring From a Backup |
| [`06_updating_safely.sh`](chapter_16/06_updating_safely.sh) | Updating Safely |
| [`07_disaster_recovery_drill_rebuilding_from_scratch.sh`](chapter_16/07_disaster_recovery_drill_rebuilding_from_scratch.sh) | Disaster Recovery Drill: Rebuilding From Scratch |
| [`08_versioning_backups_beyond_a_flat_rotation.sh`](chapter_16/08_versioning_backups_beyond_a_flat_rotation.sh) | Versioning Backups Beyond a Flat Rotation |
| [`09_README.md`](chapter_16/09_README.md) | Documenting Your Own Setup |
| [`10_full_check.sh`](chapter_16/10_full_check.sh) | A Complete Setup-to-Backup Verification Script |
| [`11_troubleshooting_backupsh_fails_with_a_permissions.txt`](chapter_16/11_troubleshooting_backupsh_fails_with_a_permissions.txt) | Troubleshooting |
| [`12_troubleshooting_rclone_copy_fails_with_an.sh`](chapter_16/12_troubleshooting_rclone_copy_fails_with_an.sh) | Troubleshooting |
| [`13_troubleshooting_a_restored_database_appears_to_be.sh`](chapter_16/13_troubleshooting_a_restored_database_appears_to_be.sh) | Troubleshooting |

### Appendix A: Command Reference

| File | Book section |
|---|---|
| [`01_chapter_2_server_basics.sh`](appendix_a/01_chapter_2_server_basics.sh) | Chapter 2 — Server Basics |
| [`02_chapter_3_ssh_users_and_the_firewall.sh`](appendix_a/02_chapter_3_ssh_users_and_the_firewall.sh) | Chapter 3 — SSH, Users, and the Firewall |
| [`03_chapter_4_installing_ollama.sh`](appendix_a/03_chapter_4_installing_ollama.sh) | Chapter 4 — Installing Ollama |
| [`04_chapter_5_running_models.sh`](appendix_a/04_chapter_5_running_models.sh) | Chapter 5 — Running Models |
| [`05_chapter_6_model_sizing.sh`](appendix_a/05_chapter_6_model_sizing.sh) | Chapter 6 — Model Sizing |
| [`06_chapter_7_open_webui.sh`](appendix_a/06_chapter_7_open_webui.sh) | Chapter 7 — Open WebUI |
| [`07_chapter_8_the_ollama_api.sh`](appendix_a/07_chapter_8_the_ollama_api.sh) | Chapter 8 — The Ollama API |
| [`08_chapter_9_the_fastapi_backend.sh`](appendix_a/08_chapter_9_the_fastapi_backend.sh) | Chapter 9 — The FastAPI Backend |
| [`09_chapter_12_domain_and_https.sh`](appendix_a/09_chapter_12_domain_and_https.sh) | Chapter 12 — Domain and HTTPS |
| [`10_chapter_13_authentication.sh`](appendix_a/10_chapter_13_authentication.sh) | Chapter 13 — Authentication |
| [`11_chapter_14_performance.sh`](appendix_a/11_chapter_14_performance.sh) | Chapter 14 — Performance |
| [`12_chapter_15_monitoring.sh`](appendix_a/12_chapter_15_monitoring.sh) | Chapter 15 — Monitoring |
| [`13_chapter_16_backups_and_updates.sh`](appendix_a/13_chapter_16_backups_and_updates.sh) | Chapter 16 — Backups and Updates |

### Appendix B: Reusable Configuration Patterns

| File | Book section |
|---|---|
| [`01_ufw_baseline_chapter_3.sh`](appendix_b/01_ufw_baseline_chapter_3.sh) | ufw Baseline (Chapter 3) |
| [`02_sshd_config_hardening_chapter_3.txt`](appendix_b/02_sshd_config_hardening_chapter_3.txt) | sshd_config Hardening (Chapter 3) |
| [`03_nginx_reverse_proxy_chapter_12.conf`](appendix_b/03_nginx_reverse_proxy_chapter_12.conf) | Nginx Reverse Proxy (Chapter 12) |
| [`04_systemd_service_chatbot_backend_chapter_14.service`](appendix_b/04_systemd_service_chatbot_backend_chapter_14.service) | systemd Service — Chatbot Backend (Chapter 14) |
| [`05_ollama_systemd_overrides_chapter_14.service`](appendix_b/05_ollama_systemd_overrides_chapter_14.service) | Ollama systemd Overrides (Chapter 14) |
| [`06_database_schema_chapters_10_11_13.sql`](appendix_b/06_database_schema_chapters_10_11_13.sql) | Database Schema (Chapters 10, 11, 13) |
| [`07_backup_script_chapter_16.sh`](appendix_b/07_backup_script_chapter_16.sh) | Backup Script (Chapter 16) |

### Appendix C: Master Troubleshooting Reference

| File | Book section |
|---|---|
| [`01_chapter_2_vps_provisioning_server_shows_active_but.sh`](appendix_c/01_chapter_2_vps_provisioning_server_shows_active_but.sh) | Chapter 2 — VPS Provisioning |
| [`02_chapter_2_vps_provisioning_chose_password_auth.sh`](appendix_c/02_chapter_2_vps_provisioning_chose_password_auth.sh) | Chapter 2 — VPS Provisioning |
| [`03_chapter_3_ssh_and_firewall_locked_out_after.txt`](appendix_c/03_chapter_3_ssh_and_firewall_locked_out_after.txt) | Chapter 3 — SSH and Firewall |
| [`04_chapter_3_ssh_and_firewall_ssh_copy_id_unavailable.sh`](appendix_c/04_chapter_3_ssh_and_firewall_ssh_copy_id_unavailable.sh) | Chapter 3 — SSH and Firewall |
| [`05_chapter_4_ollama_installation_systemctl_status.sh`](appendix_c/05_chapter_4_ollama_installation_systemctl_status.sh) | Chapter 4 — Ollama Installation |
| [`06_chapter_8_the_api_curl_returns_connection_refused.sh`](appendix_c/06_chapter_8_the_api_curl_returns_connection_refused.sh) | Chapter 8 — The API |
| [`07_chapter_12_domain_and_https_certbot_fails_domain.sh`](appendix_c/07_chapter_12_domain_and_https_certbot_fails_domain.sh) | Chapter 12 — Domain and HTTPS |
| [`08_chapter_12_domain_and_https_nginx_shows_502_bad.sh`](appendix_c/08_chapter_12_domain_and_https_nginx_shows_502_bad.sh) | Chapter 12 — Domain and HTTPS |
| [`09_chapter_15_monitoring_cron_health_check_never_runs.sh`](appendix_c/09_chapter_15_monitoring_cron_health_check_never_runs.sh) | Chapter 15 — Monitoring |
| [`10_chapter_15_monitoring_journal_logs_filling_disk.sh`](appendix_c/10_chapter_15_monitoring_journal_logs_filling_disk.sh) | Chapter 15 — Monitoring |
| [`11_chapter_16_backups_restored_database_missing.sh`](appendix_c/11_chapter_16_backups_restored_database_missing.sh) | Chapter 16 — Backups |

## Disclaimer

These examples are provided for readers of the book. Review every command and script before running it on your own server, especially the ones that use `sudo`, change the firewall or SSH settings, or delete files.
