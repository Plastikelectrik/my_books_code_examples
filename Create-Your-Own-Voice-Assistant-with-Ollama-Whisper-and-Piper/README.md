# Create Your Own Voice Assistant with Ollama, Whisper and Piper — Code Examples

Companion code for the book **Create Your Own Voice Assistant with Ollama, Whisper and Piper**, by Óscar Gómez Fernández.

This folder contains every code listing from the book (278 files), organised by chapter. Each file starts with the listing number inside its chapter, followed by the name of the section where it appears, so you can find it in the book easily.

## What you need

- A VPS running **Ubuntu 22.04/24.04 LTS** — see Chapter 2
- **Ollama** with a small chat model such as `llama3.2:3b` — see Chapter 2
- **Whisper** for speech-to-text and **Piper** for text-to-speech, plus `ffmpeg` — see Chapters 4 and 5
- **Python 3.10+** with a virtual environment (`python3 -m venv venv`) and the packages each chapter installs, mainly `fastapi`, `uvicorn` and `requests`
- A modern web browser with microphone access for the browser interface from Chapter 7 onwards

## How to use these files

1. Read the matching section in the book first: the text explains what each listing does and why.
2. Copy the file to your server, or clone this repository.
3. Replace placeholders such as `YOUR_SERVER_IP` or `voice.yourdomain.com` with your own values.
4. Shell files (`.sh`) hold the commands to type on the server; the ones that start with `#!/bin/bash` can be run with `bash script.sh`. Python files (`.py`) run with `python3 file.py` inside your virtual environment. HTML files open in the browser, served by the backend you build in the book.

Some listings are short snippets that are meant to be added to a file from an earlier chapter, not run on their own (for example, code that uses `await` and belongs inside an `async` function). The text next to them in the book says where they belong.

| File type | Contents |
|---|---|
| `.py` | Python code (Whisper, Piper, FastAPI backend, WebSocket server) |
| `.sh` | Shell commands and scripts |
| `.html` | Browser pages and UI components |
| `.js` | JavaScript snippets for the browser |
| `.sql` | SQLite schemas |
| `.service` | systemd units |
| `.conf` | Nginx configuration |
| `.example` | Example environment file |
| `.txt` / `.md` | Notes, checklists, troubleshooting tips and layouts |

## Contents

### Chapter 1: Why Build Your Own Voice Assistant

| File | Book section |
|---|---|
| [`01_troubleshooting_i_want_to_try_whisper_or_piper.sh`](chapter_01/01_troubleshooting_i_want_to_try_whisper_or_piper.sh) | Troubleshooting |
| [`02_troubleshooting_im_not_sure_my_use_case_needs.txt`](chapter_01/02_troubleshooting_im_not_sure_my_use_case_needs.txt) | Troubleshooting |

### Chapter 2: Setting Up Your VPS and Ollama

| File | Book section |
|---|---|
| [`01_securing_the_server.sh`](chapter_02/01_securing_the_server.sh) | Securing the Server |
| [`02_securing_the_server.sh`](chapter_02/02_securing_the_server.sh) | Securing the Server |
| [`03_securing_the_server.sh`](chapter_02/03_securing_the_server.sh) | Securing the Server |
| [`04_securing_the_server.sh`](chapter_02/04_securing_the_server.sh) | Securing the Server |
| [`05_securing_the_server.sh`](chapter_02/05_securing_the_server.sh) | Securing the Server |
| [`06_installing_ollama.sh`](chapter_02/06_installing_ollama.sh) | Installing Ollama |
| [`07_installing_ollama.sh`](chapter_02/07_installing_ollama.sh) | Installing Ollama |
| [`08_installing_system_audio_dependencies.sh`](chapter_02/08_installing_system_audio_dependencies.sh) | Installing System Audio Dependencies |
| [`09_installing_system_audio_dependencies.sh`](chapter_02/09_installing_system_audio_dependencies.sh) | Installing System Audio Dependencies |
| [`10_initial_setup.sh`](chapter_02/10_initial_setup.sh) | A Complete Setup Script |
| [`11_a_provisioning_checklist.txt`](chapter_02/11_a_provisioning_checklist.txt) | A Provisioning Checklist |
| [`12_verify_setup.sh`](chapter_02/12_verify_setup.sh) | A Complete Post-Install Verification Script |
| [`13_confirming_firewall_rules_persist_after_reboot.sh`](chapter_02/13_confirming_firewall_rules_persist_after_reboot.sh) | Confirming Firewall Rules Persist After Reboot |
| [`14_verify_firewall.sh`](chapter_02/14_verify_firewall.sh) | A Complete Firewall Verification |
| [`15_a_note_on_swap_space.sh`](chapter_02/15_a_note_on_swap_space.sh) | A Note on Swap Space |
| [`16_a_note_on_testing_the_vps_before_committing.sh`](chapter_02/16_a_note_on_testing_the_vps_before_committing.sh) | A Note on Testing the VPS Before Committing Further |
| [`17_a_note_on_monitoring_disk_usage_from_the_start.sh`](chapter_02/17_a_note_on_monitoring_disk_usage_from_the_start.sh) | A Note on Monitoring Disk Usage From the Start |
| [`18_final_ch2_check.sh`](chapter_02/18_final_ch2_check.sh) | A Complete Health Check Before Moving to Chapter 3 |
| [`19_compare_regions.sh`](chapter_02/19_compare_regions.sh) | A Complete Region Latency Comparison Script |
| [`20_region_cost_comparison.py`](chapter_02/20_region_cost_comparison.py) | A Complete Multi-Region Cost Comparison |
| [`21_a_complete_ssh_config_template_for_this_project.txt`](chapter_02/21_a_complete_ssh_config_template_for_this_project.txt) | A Complete SSH Config Template for This Project |
| [`22_troubleshooting_locked_out_after_disabling.txt`](chapter_02/22_troubleshooting_locked_out_after_disabling.txt) | Troubleshooting |
| [`23_troubleshooting_systemctl_status_ollama_shows.sh`](chapter_02/23_troubleshooting_systemctl_status_ollama_shows.sh) | Troubleshooting |
| [`24_troubleshooting_ffmpeg_version_reports_command_not.sh`](chapter_02/24_troubleshooting_ffmpeg_version_reports_command_not.sh) | Troubleshooting |

### Chapter 3: Understanding the Voice Pipeline: STT, LLM, TTS

| File | Book section |
|---|---|
| [`01_choosing_a_model_for_voice_specifically.sh`](chapter_03/01_choosing_a_model_for_voice_specifically.sh) | Choosing a Model for Voice Specifically |
| [`02_sizing.py`](chapter_03/02_sizing.py) | A Sizing Calculator for the Full Pipeline |
| [`03_combined_benchmark.py`](chapter_03/03_combined_benchmark.py) | A Complete Combined Benchmark Script |
| [`04_compare_providers.py`](chapter_03/04_compare_providers.py) | A Complete Provider Comparison Table Generator |
| [`05_pipeline_snapshot.sh`](chapter_03/05_pipeline_snapshot.sh) | A Complete Pipeline Health Snapshot Tool |
| [`06_full_model_comparison.py`](chapter_03/06_full_model_comparison.py) | A Complete Model Comparison Report Generator |
| [`07_troubleshooting_im_not_sure_which_whisper_size_to.txt`](chapter_03/07_troubleshooting_im_not_sure_which_whisper_size_to.txt) | Troubleshooting |

### Chapter 4: Speech-to-Text with Whisper

| File | Book section |
|---|---|
| [`01_installing_whisper.sh`](chapter_04/01_installing_whisper.sh) | Installing Whisper |
| [`02_record_test.py`](chapter_04/02_record_test.py) | Your First Transcription |
| [`03_your_first_transcription.sh`](chapter_04/03_your_first_transcription.sh) | Your First Transcription |
| [`04_benchmark_whisper.py`](chapter_04/04_benchmark_whisper.py) | Benchmarking Whisper Sizes Against Your Own Voice |
| [`05_keeping_the_model_loaded.py`](chapter_04/05_keeping_the_model_loaded.py) | Keeping the Model Loaded |
| [`06_handling_silence_and_noise.py`](chapter_04/06_handling_silence_and_noise.py) | Handling Silence and Noise |
| [`07_forcing_a_specific_language.py`](chapter_04/07_forcing_a_specific_language.py) | Forcing a Specific Language |
| [`08_stt.py`](chapter_04/08_stt.py) | A Complete Whisper Module, Assembled |
| [`09_a_note_on_batch_transcription.py`](chapter_04/09_a_note_on_batch_transcription.py) | A Note on Batch Transcription |
| [`10_ch4_complete_test.py`](chapter_04/10_ch4_complete_test.py) | A Complete Standalone Test Script |
| [`11_a_note_on_warming_up_the_model.py`](chapter_04/11_a_note_on_warming_up_the_model.py) | A Note on Warming Up the Model |
| [`12_understanding_word_level_timestamps.py`](chapter_04/12_understanding_word_level_timestamps.py) | Understanding Word-Level Timestamps |
| [`13_stt_server.py`](chapter_04/13_stt_server.py) | A Complete Whisper Server Wrapper |
| [`14_a_complete_audio_format_validation_function.py`](chapter_04/14_a_complete_audio_format_validation_function.py) | A Complete Audio Format Validation Function |
| [`15_a_complete_audio_format_validation_function.py`](chapter_04/15_a_complete_audio_format_validation_function.py) | A Complete Audio Format Validation Function |
| [`16_dev_routes.py`](chapter_04/16_dev_routes.py) | A Complete FastAPI Route for Batch Testing |
| [`17_a_complete_fastapi_route_for_batch_testing.py`](chapter_04/17_a_complete_fastapi_route_for_batch_testing.py) | A Complete FastAPI Route for Batch Testing |
| [`18_a_note_on_whisper_model_file_locations.sh`](chapter_04/18_a_note_on_whisper_model_file_locations.sh) | A Note on Whisper Model File Locations |
| [`19_batch_transcribe.py`](chapter_04/19_batch_transcribe.py) | A Complete Multi-File Batch Transcription Tool |
| [`20_accuracy_report.py`](chapter_04/20_accuracy_report.py) | A Complete Accuracy Comparison Report Generator |
| [`21_troubleshooting_pip_install_faster_whisper_fails.sh`](chapter_04/21_troubleshooting_pip_install_faster_whisper_fails.sh) | Troubleshooting |
| [`22_troubleshooting_transcription_is_extremely_slow.txt`](chapter_04/22_troubleshooting_transcription_is_extremely_slow.txt) | Troubleshooting |
| [`23_troubleshooting_the_transcript_is_empty_or_clearly.txt`](chapter_04/23_troubleshooting_the_transcript_is_empty_or_clearly.txt) | Troubleshooting |

### Chapter 5: Text-to-Speech with Piper

| File | Book section |
|---|---|
| [`01_installing_piper.sh`](chapter_05/01_installing_piper.sh) | Installing Piper |
| [`02_downloading_a_voice.sh`](chapter_05/02_downloading_a_voice.sh) | Downloading a Voice |
| [`03_your_first_synthesis.sh`](chapter_05/03_your_first_synthesis.sh) | Your First Synthesis |
| [`04_calling_piper_from_python.py`](chapter_05/04_calling_piper_from_python.py) | Calling Piper from Python |
| [`05_calling_piper_from_python.py`](chapter_05/05_calling_piper_from_python.py) | Calling Piper from Python |
| [`06_measuring_synthesis_speed.py`](chapter_05/06_measuring_synthesis_speed.py) | Measuring Synthesis Speed |
| [`07_handling_text_piper_struggles_with.py`](chapter_05/07_handling_text_piper_struggles_with.py) | Handling Text Piper Struggles With |
| [`08_adjusting_speaking_rate.sh`](chapter_05/08_adjusting_speaking_rate.sh) | Adjusting Speaking Rate |
| [`09_tts.py`](chapter_05/09_tts.py) | A Complete Piper Module, Assembled |
| [`10_compare_voices.py`](chapter_05/10_compare_voices.py) | Comparing Voices Side by Side |
| [`11_ch5_complete_test.py`](chapter_05/11_ch5_complete_test.py) | A Complete Standalone Test Script |
| [`12_tts_server.py`](chapter_05/12_tts_server.py) | A Complete Piper Server Wrapper |
| [`13_download_and_test_voices.py`](chapter_05/13_download_and_test_voices.py) | A Complete Voice Selection Script |
| [`14_ab_test_voices.py`](chapter_05/14_ab_test_voices.py) | A Complete A/B Voice Comparison Tool |
| [`15_a_complete_voice_preview_web_page.html`](chapter_05/15_a_complete_voice_preview_web_page.html) | A Complete Voice Preview Web Page |
| [`16_a_complete_voice_preview_web_page.py`](chapter_05/16_a_complete_voice_preview_web_page.py) | A Complete Voice Preview Web Page |
| [`17_inspect_voice.py`](chapter_05/17_inspect_voice.py) | A Complete Voice Metadata Inspector |
| [`18_troubleshooting_piper_produces_no_audio_or_an.sh`](chapter_05/18_troubleshooting_piper_produces_no_audio_or_an.sh) | Troubleshooting |
| [`19_troubleshooting_subprocessrun_raises.sh`](chapter_05/19_troubleshooting_subprocessrun_raises.sh) | Troubleshooting |

### Chapter 6: Wiring STT + LLM + TTS Together: A Command-Line Prototype

| File | Book section |
|---|---|
| [`01_voice_loop.py`](chapter_06/01_voice_loop.py) | The Complete Loop |
| [`02_a_system_prompt_tuned_for_speech.py`](chapter_06/02_a_system_prompt_tuned_for_speech.py) | A System Prompt Tuned for Speech |
| [`03_running_the_complete_loop.py`](chapter_06/03_running_the_complete_loop.py) | Running the Complete Loop |
| [`04_running_the_complete_loop.sh`](chapter_06/04_running_the_complete_loop.sh) | Running the Complete Loop |
| [`05_testing_a_multi_turn_conversation.py`](chapter_06/05_testing_a_multi_turn_conversation.py) | Testing a Multi-Turn Conversation |
| [`06_measuring_the_whole_pipelines_time.py`](chapter_06/06_measuring_the_whole_pipelines_time.py) | Measuring the Whole Pipeline’s Time |
| [`07_a_note_on_testing_without_a_real_microphone.sh`](chapter_06/07_a_note_on_testing_without_a_real_microphone.sh) | A Note on Testing Without a Real Microphone |
| [`08_voice_loop.py`](chapter_06/08_voice_loop.py) | A Complete voice_loop.py, Fully Assembled |
| [`09_interactive_test.py`](chapter_06/09_interactive_test.py) | A Complete Interactive Test Harness |
| [`10_a_note_on_error_handling_in_the_prototype.py`](chapter_06/10_a_note_on_error_handling_in_the_prototype.py) | A Note on Error Handling in the Prototype |
| [`11_config.py`](chapter_06/11_config.py) | A Complete Configuration Module |
| [`12_batch_test_prototype.py`](chapter_06/12_batch_test_prototype.py) | A Complete Batch-Testing Script for the Prototype |
| [`13_export_prototype_session.py`](chapter_06/13_export_prototype_session.py) | A Complete Conversation Log Exporter for the Prototype |
| [`14_ready_for_chapter7.sh`](chapter_06/14_ready_for_chapter7.sh) | A Complete Environment Sanity Check Before Chapter 7 |
| [`15_troubleshooting_the_reply_sounds_unnaturally_long.txt`](chapter_06/15_troubleshooting_the_reply_sounds_unnaturally_long.txt) | Troubleshooting |
| [`16_troubleshooting_history_grows_unbounded_across_a.txt`](chapter_06/16_troubleshooting_history_grows_unbounded_across_a.txt) | Troubleshooting |

### Chapter 7: Building a Browser-Based Audio Interface

| File | Book section |
|---|---|
| [`01_capturing_the_microphone.html`](chapter_07/01_capturing_the_microphone.html) | Capturing the Microphone |
| [`02_getting_the_recorded_audio_out.js`](chapter_07/02_getting_the_recorded_audio_out.js) | Getting the Recorded Audio Out |
| [`03_main.py`](chapter_07/03_main.py) | A Minimal FastAPI Endpoint to Receive It |
| [`04_testing_end_to_end.sh`](chapter_07/04_testing_end_to_end.sh) | Testing End to End |
| [`05_testing_end_to_end.sh`](chapter_07/05_testing_end_to_end.sh) | Testing End to End |
| [`06_handling_denied_microphone_permission_gracefully.js`](chapter_07/06_handling_denied_microphone_permission_gracefully.js) | Handling Denied Microphone Permission Gracefully |
| [`07_a_complete_static_page_assembled.html`](chapter_07/07_a_complete_static_page_assembled.html) | A Complete Static Page, Assembled |
| [`08_a_note_on_visual_feedback_during_recording.js`](chapter_07/08_a_note_on_visual_feedback_during_recording.js) | A Note on Visual Feedback During Recording |
| [`09_a_complete_error_display_component.html`](chapter_07/09_a_complete_error_display_component.html) | A Complete Error Display Component |
| [`10_a_note_on_keyboard_accessibility.js`](chapter_07/10_a_note_on_keyboard_accessibility.js) | A Note on Keyboard Accessibility |
| [`11_a_complete_settings_panel.html`](chapter_07/11_a_complete_settings_panel.html) | A Complete Settings Panel |
| [`12_a_complete_dark_mode_toggle.html`](chapter_07/12_a_complete_dark_mode_toggle.html) | A Complete Dark Mode Toggle |
| [`13_a_complete_loading_state_component.html`](chapter_07/13_a_complete_loading_state_component.html) | A Complete Loading State Component |
| [`14_a_complete_browser_compatibility_check.html`](chapter_07/14_a_complete_browser_compatibility_check.html) | A Complete Browser Compatibility Check |
| [`15_troubleshooting_the_browser_never_shows_a.txt`](chapter_07/15_troubleshooting_the_browser_never_shows_a.txt) | Troubleshooting |
| [`16_troubleshooting_ffmpeg_conversion_fails_with.sh`](chapter_07/16_troubleshooting_ffmpeg_conversion_fails_with.sh) | Troubleshooting |

### Chapter 8: Streaming Audio to Your Server

| File | Book section |
|---|---|
| [`01_a_websocket_endpoint.py`](chapter_08/01_a_websocket_endpoint.py) | A WebSocket Endpoint |
| [`02_streaming_from_the_browser.js`](chapter_08/02_streaming_from_the_browser.js) | Streaming From the Browser |
| [`03_reassembling_chunks_into_valid_audio.py`](chapter_08/03_reassembling_chunks_into_valid_audio.py) | Reassembling Chunks Into Valid Audio |
| [`04_a_complete_websocket_handler_assembled.py`](chapter_08/04_a_complete_websocket_handler_assembled.py) | A Complete WebSocket Handler, Assembled |
| [`05_a_note_on_connection_recovery.js`](chapter_08/05_a_note_on_connection_recovery.js) | A Note on Connection Recovery |
| [`06_test_ws_client.py`](chapter_08/06_test_ws_client.py) | A Complete Standalone WebSocket Test Client |
| [`07_a_complete_standalone_websocket_test_client.sh`](chapter_08/07_a_complete_standalone_websocket_test_client.sh) | A Complete Standalone WebSocket Test Client |
| [`08_a_note_on_websocket_keep_alive.js`](chapter_08/08_a_note_on_websocket_keep_alive.js) | A Note on WebSocket Keep-Alive |
| [`09_a_note_on_websocket_keep_alive.txt`](chapter_08/09_a_note_on_websocket_keep_alive.txt) | A Note on WebSocket Keep-Alive |
| [`10_a_complete_chunked_upload_fallback.py`](chapter_08/10_a_complete_chunked_upload_fallback.py) | A Complete Chunked Upload Fallback |
| [`11_a_complete_connection_state_machine.js`](chapter_08/11_a_complete_connection_state_machine.js) | A Complete Connection State Machine |
| [`12_a_complete_client_side_audio_level_meter.html`](chapter_08/12_a_complete_client_side_audio_level_meter.html) | A Complete Client-Side Audio Level Meter |
| [`13_a_complete_connection_diagnostics_panel.html`](chapter_08/13_a_complete_connection_diagnostics_panel.html) | A Complete Connection Diagnostics Panel |
| [`14_estimate_bandwidth.py`](chapter_08/14_estimate_bandwidth.py) | A Complete Bandwidth Usage Estimator |
| [`15_troubleshooting_the_websocket_connection_closes.sh`](chapter_08/15_troubleshooting_the_websocket_connection_closes.sh) | Troubleshooting |
| [`16_troubleshooting_audio_plays_back_garbled_or_silent.txt`](chapter_08/16_troubleshooting_audio_plays_back_garbled_or_silent.txt) | Troubleshooting |

### Chapter 9: Real-Time Transcription While Speaking

| File | Book section |
|---|---|
| [`01_server_side_periodic_re_transcription.py`](chapter_09/01_server_side_periodic_re_transcription.py) | Server-Side: Periodic Re-Transcription |
| [`02_browser_side_displaying_the_growing_transcript.js`](chapter_09/02_browser_side_displaying_the_growing_transcript.js) | Browser Side: Displaying the Growing Transcript |
| [`03_debouncing_unnecessary_updates.py`](chapter_09/03_debouncing_unnecessary_updates.py) | Debouncing Unnecessary Updates |
| [`04_main.py`](chapter_09/04_main.py) | A Complete Real-Time Handler, Assembled |
| [`05_a_note_on_adjusting_the_re_transcription_interval.py`](chapter_09/05_a_note_on_adjusting_the_re_transcription_interval.py) | A Note on Adjusting the Re-Transcription Interval |
| [`06_a_complete_partial_transcript_ui_component.html`](chapter_09/06_a_complete_partial_transcript_ui_component.html) | A Complete Partial Transcript UI Component |
| [`07_a_complete_client_side_transcript_history_display.html`](chapter_09/07_a_complete_client_side_transcript_history_display.html) | A Complete Client-Side Transcript History Display |
| [`08_a_complete_adaptive_interval_implementation.py`](chapter_09/08_a_complete_adaptive_interval_implementation.py) | A Complete Adaptive Interval Implementation |
| [`09_a_complete_client_side_partial_transcript_fade.html`](chapter_09/09_a_complete_client_side_partial_transcript_fade.html) | A Complete Client-Side Partial Transcript Fade Effect |
| [`10_a_complete_partial_transcript_confidence_indicator.py`](chapter_09/10_a_complete_partial_transcript_confidence_indicator.py) | A Complete Partial Transcript Confidence Indicator |
| [`11_a_complete_partial_transcript_confidence_indicator.js`](chapter_09/11_a_complete_partial_transcript_confidence_indicator.js) | A Complete Partial Transcript Confidence Indicator |
| [`12_a_complete_transcript_diffing_tool.py`](chapter_09/12_a_complete_transcript_diffing_tool.py) | A Complete Transcript Diffing Tool |
| [`13_troubleshooting_partial_transcripts_never_appear.txt`](chapter_09/13_troubleshooting_partial_transcripts_never_appear.txt) | Troubleshooting |
| [`14_troubleshooting_the_server_becomes_sluggish_during.txt`](chapter_09/14_troubleshooting_the_server_becomes_sluggish_during.txt) | Troubleshooting |

### Chapter 10: Making the Assistant Conversational

| File | Book section |
|---|---|
| [`01_connecting_the_websocket_to_a_real_conversation.py`](chapter_10/01_connecting_the_websocket_to_a_real_conversation.py) | Connecting the WebSocket to a Real Conversation |
| [`02_schema.sql`](chapter_10/02_schema.sql) | A SQLite Conversation Store |
| [`03_db.py`](chapter_10/03_db.py) | A SQLite Conversation Store |
| [`04_starting_a_new_conversation_vs_continuing_one.js`](chapter_10/04_starting_a_new_conversation_vs_continuing_one.js) | Starting a New Conversation vs. Continuing One |
| [`05_playing_back_the_reply_automatically.js`](chapter_10/05_playing_back_the_reply_automatically.js) | Playing Back the Reply Automatically |
| [`06_db.py`](chapter_10/06_db.py) | A Complete db.py, Assembled |
| [`07_a_complete_conversation_api.py`](chapter_10/07_a_complete_conversation_api.py) | A Complete Conversation API |
| [`08_a_complete_conversation_management_ui.html`](chapter_10/08_a_complete_conversation_management_ui.html) | A Complete Conversation Management UI |
| [`09_a_note_on_exporting_conversation_history.py`](chapter_10/09_a_note_on_exporting_conversation_history.py) | A Note on Exporting Conversation History |
| [`10_a_note_on_conversation_titling.py`](chapter_10/10_a_note_on_conversation_titling.py) | A Note on Conversation Titling |
| [`11_a_complete_conversation_deletion_endpoint.py`](chapter_10/11_a_complete_conversation_deletion_endpoint.py) | A Complete Conversation Deletion Endpoint |
| [`12_a_complete_message_search_function.py`](chapter_10/12_a_complete_message_search_function.py) | A Complete Message Search Function |
| [`13_schema.sql`](chapter_10/13_schema.sql) | A Complete Extended Schema, Assembled |
| [`14_a_complete_conversation_statistics_endpoint.py`](chapter_10/14_a_complete_conversation_statistics_endpoint.py) | A Complete Conversation Statistics Endpoint |
| [`15_prune_old_conversations.py`](chapter_10/15_prune_old_conversations.py) | A Complete Conversation Pruning Script |
| [`16_a_complete_conversation_merge_tool.py`](chapter_10/16_a_complete_conversation_merge_tool.py) | A Complete Conversation Merge Tool |
| [`17_export_all_conversations.py`](chapter_10/17_export_all_conversations.py) | A Complete Conversation Archive Export |
| [`18_troubleshooting_the_assistant_seems_to_forget_what.js`](chapter_10/18_troubleshooting_the_assistant_seems_to_forget_what.js) | Troubleshooting |
| [`19_troubleshooting_audio_playback_fails_silently_in.txt`](chapter_10/19_troubleshooting_audio_playback_fails_silently_in.txt) | Troubleshooting |

### Chapter 11: Reducing Latency: Streaming Responses End to End

| File | Book section |
|---|---|
| [`01_measuring_the_real_baseline.py`](chapter_11/01_measuring_the_real_baseline.py) | Measuring the Real Baseline |
| [`02_optimization_1_streaming_ollamas_response.py`](chapter_11/02_optimization_1_streaming_ollamas_response.py) | Optimization 1: Streaming Ollama’s Response |
| [`03_optimization_2_keep_alive_to_avoid_reload_delays.txt`](chapter_11/03_optimization_2_keep_alive_to_avoid_reload_delays.txt) | Optimization 2: keep_alive to Avoid Reload Delays |
| [`04_optimization_4_reducing_pipers_startup_cost.sh`](chapter_11/04_optimization_4_reducing_pipers_startup_cost.sh) | Optimization 4: Reducing Piper’s Startup Cost |
| [`05_optimization_4_reducing_pipers_startup_cost.py`](chapter_11/05_optimization_4_reducing_pipers_startup_cost.py) | Optimization 4: Reducing Piper’s Startup Cost |
| [`06_llm.py`](chapter_11/06_llm.py) | A Complete Streaming Synthesis Function, Assembled |
| [`07_latency_test.py`](chapter_11/07_latency_test.py) | A Complete Latency Test Harness |
| [`08_a_complete_browser_side_audio_queue.js`](chapter_11/08_a_complete_browser_side_audio_queue.js) | A Complete Browser-Side Audio Queue |
| [`09_warmup.py`](chapter_11/09_warmup.py) | A Complete Cold-Start Warm-Up Routine |
| [`10_a_complete_cold_start_warm_up_routine.py`](chapter_11/10_a_complete_cold_start_warm_up_routine.py) | A Complete Cold-Start Warm-Up Routine |
| [`11_generate_latency_report.py`](chapter_11/11_generate_latency_report.py) | A Complete Latency Report Generator |
| [`12_a_complete_sentence_splitting_function_hardened.py`](chapter_11/12_a_complete_sentence_splitting_function_hardened.py) | A Complete Sentence Splitting Function, Hardened |
| [`13_latency_config.py`](chapter_11/13_latency_config.py) | A Complete Latency Budget Configuration |
| [`14_a_complete_comparative_latency_dashboard.py`](chapter_11/14_a_complete_comparative_latency_dashboard.py) | A Complete Comparative Latency Dashboard |
| [`15_a_complete_percentile_latency_report.py`](chapter_11/15_a_complete_percentile_latency_report.py) | A Complete Percentile Latency Report |
| [`16_load_test.py`](chapter_11/16_load_test.py) | A Complete Load Testing Script |
| [`17_troubleshooting_streamed_sentences_play_out_of.txt`](chapter_11/17_troubleshooting_streamed_sentences_play_out_of.txt) | Troubleshooting |
| [`18_troubleshooting_split_first_sentence_produces.txt`](chapter_11/18_troubleshooting_split_first_sentence_produces.txt) | Troubleshooting |

### Chapter 12: Wake Word Detection

| File | Book section |
|---|---|
| [`01_using_openwakeword_via_a_browser_compatible_build.html`](chapter_12/01_using_openwakeword_via_a_browser_compatible_build.html) | Using openWakeWord via a Browser-Compatible Build |
| [`02_a_simpler_alternative_client_side_volume_detection.js`](chapter_12/02_a_simpler_alternative_client_side_volume_detection.js) | A Simpler Alternative: Client-Side Volume Detection |
| [`03_handling_false_wake_ups.py`](chapter_12/03_handling_false_wake_ups.py) | Handling False Wake-Ups |
| [`04_a_complete_volume_threshold_wake_trigger_assembled.html`](chapter_12/04_a_complete_volume_threshold_wake_trigger_assembled.html) | A Complete Volume-Threshold Wake Trigger, Assembled |
| [`05_a_complete_wake_word_status_indicator.html`](chapter_12/05_a_complete_wake_word_status_indicator.html) | A Complete Wake Word Status Indicator |
| [`06_a_note_on_combining_wake_word_with_timeout.js`](chapter_12/06_a_note_on_combining_wake_word_with_timeout.js) | A Note on Combining Wake Word With Timeout |
| [`07_a_complete_wake_word_integration_assembled.html`](chapter_12/07_a_complete_wake_word_integration_assembled.html) | A Complete Wake Word Integration, Assembled |
| [`08_a_note_on_disabling_wake_word_temporarily.js`](chapter_12/08_a_note_on_disabling_wake_word_temporarily.js) | A Note on Disabling Wake Word Temporarily |
| [`09_a_complete_wake_word_calibration_tool.html`](chapter_12/09_a_complete_wake_word_calibration_tool.html) | A Complete Wake Word Calibration Tool |
| [`10_a_complete_wake_word_enabledisable_persistence.js`](chapter_12/10_a_complete_wake_word_enabledisable_persistence.js) | A Complete Wake Word Enable/Disable Persistence |
| [`11_troubleshooting_the_wake_word_triggers_constantly.txt`](chapter_12/11_troubleshooting_the_wake_word_triggers_constantly.txt) | Troubleshooting |
| [`12_troubleshooting_the_wake_word_never_triggers_even.txt`](chapter_12/12_troubleshooting_the_wake_word_never_triggers_even.txt) | Troubleshooting |

### Chapter 13: Giving Your Assistant Tools

| File | Book section |
|---|---|
| [`01_voice_appropriate_tools.py`](chapter_13/01_voice_appropriate_tools.py) | Voice-Appropriate Tools |
| [`02_wiring_tools_into_the_streaming_loop.py`](chapter_13/02_wiring_tools_into_the_streaming_loop.py) | Wiring Tools Into the Streaming Loop |
| [`03_a_note_taking_tool_by_voice.py`](chapter_13/03_a_note_taking_tool_by_voice.py) | A Note-Taking Tool by Voice |
| [`04_confirming_before_destructive_actions.py`](chapter_13/04_confirming_before_destructive_actions.py) | Confirming Before Destructive Actions |
| [`05_tools.py`](chapter_13/05_tools.py) | A Complete tools.py, Assembled |
| [`06_test_tools.py`](chapter_13/06_test_tools.py) | A Complete Tool Test Harness |
| [`07_a_weather_tool_by_voice.py`](chapter_13/07_a_weather_tool_by_voice.py) | A Weather Tool by Voice |
| [`08_a_complete_reminder_tool.py`](chapter_13/08_a_complete_reminder_tool.py) | A Complete Reminder Tool |
| [`09_a_complete_note_listing_tool.py`](chapter_13/09_a_complete_note_listing_tool.py) | A Complete Note-Listing Tool |
| [`10_a_complete_timer_tool.py`](chapter_13/10_a_complete_timer_tool.py) | A Complete Timer Tool |
| [`11_tools.py`](chapter_13/11_tools.py) | A Complete Tool Registry Module, Assembled |
| [`12_a_complete_unit_cancellation_tool.py`](chapter_13/12_a_complete_unit_cancellation_tool.py) | A Complete Unit Cancellation Tool |
| [`13_a_complete_unit_conversion_tool.py`](chapter_13/13_a_complete_unit_conversion_tool.py) | A Complete Unit Conversion Tool |
| [`14_a_complete_calculator_tool_for_voice.py`](chapter_13/14_a_complete_calculator_tool_for_voice.py) | A Complete Calculator Tool for Voice |
| [`15_troubleshooting_the_assistant_announces_tool_names.txt`](chapter_13/15_troubleshooting_the_assistant_announces_tool_names.txt) | Troubleshooting |
| [`16_troubleshooting_tool_calls_add_noticeable_extra.txt`](chapter_13/16_troubleshooting_tool_calls_add_noticeable_extra.txt) | Troubleshooting |

### Chapter 14: Deploying as a Service

| File | Book section |
|---|---|
| [`01_running_as_a_systemd_service.sh`](chapter_14/01_running_as_a_systemd_service.sh) | Running as a systemd Service |
| [`02_running_as_a_systemd_service.service`](chapter_14/02_running_as_a_systemd_service.service) | Running as a systemd Service |
| [`03_running_as_a_systemd_service.sh`](chapter_14/03_running_as_a_systemd_service.sh) | Running as a systemd Service |
| [`04_nginx_proxying_both_http_and_websocket_traffic.conf`](chapter_14/04_nginx_proxying_both_http_and_websocket_traffic.conf) | Nginx: Proxying Both HTTP and WebSocket Traffic |
| [`05_nginx_proxying_both_http_and_websocket_traffic.sh`](chapter_14/05_nginx_proxying_both_http_and_websocket_traffic.sh) | Nginx: Proxying Both HTTP and WebSocket Traffic |
| [`06_adding_authentication.py`](chapter_14/06_adding_authentication.py) | Adding Authentication |
| [`07_adding_authentication.js`](chapter_14/07_adding_authentication.js) | Adding Authentication |
| [`08_a_note_on_certificate_renewal_for_voice.sh`](chapter_14/08_a_note_on_certificate_renewal_for_voice.sh) | A Note on Certificate Renewal for Voice Specifically |
| [`09_a_complete_systemd_unit_fully_annotated.service`](chapter_14/09_a_complete_systemd_unit_fully_annotated.service) | A Complete Systemd Unit, Fully Annotated |
| [`10_a_complete_nginx_configuration_fully_assembled.conf`](chapter_14/10_a_complete_nginx_configuration_fully_assembled.conf) | A Complete Nginx Configuration, Fully Assembled |
| [`11_env.example`](chapter_14/11_env.example) | A Complete Environment Configuration File |
| [`12_a_note_on_testing_certificate_renewal_before_you.sh`](chapter_14/12_a_note_on_testing_certificate_renewal_before_you.sh) | A Note on Testing Certificate Renewal Before You Need It |
| [`13_a_complete_rate_limiter_for_the_voice_endpoint.py`](chapter_14/13_a_complete_rate_limiter_for_the_voice_endpoint.py) | A Complete Rate Limiter for the Voice Endpoint |
| [`14_auth.py`](chapter_14/14_auth.py) | A Complete auth.py, Assembled |
| [`15_a_complete_authpy_assembled.py`](chapter_14/15_a_complete_authpy_assembled.py) | A Complete auth.py, Assembled |
| [`16_preflight_ch14.sh`](chapter_14/16_preflight_ch14.sh) | A Complete Pre-Flight Deployment Script |
| [`17_a_complete_certbot_renewal_hook.sh`](chapter_14/17_a_complete_certbot_renewal_hook.sh) | A Complete Certbot Renewal Hook |
| [`18_a_complete_certbot_renewal_hook.sh`](chapter_14/18_a_complete_certbot_renewal_hook.sh) | A Complete Certbot Renewal Hook |
| [`19_a_complete_certbot_renewal_hook.sh`](chapter_14/19_a_complete_certbot_renewal_hook.sh) | A Complete Certbot Renewal Hook |
| [`20_safe_restart.sh`](chapter_14/20_safe_restart.sh) | A Complete Zero-Downtime Restart Script |
| [`21_check_suspicious_activity.sh`](chapter_14/21_check_suspicious_activity.sh) | A Complete Log-Based Intrusion Detection Check |
| [`22_blue_green_deploy.sh`](chapter_14/22_blue_green_deploy.sh) | A Complete Blue-Green Deployment Script |
| [`23_troubleshooting_the_websocket_connection_fails.sh`](chapter_14/23_troubleshooting_the_websocket_connection_fails.sh) | Troubleshooting |
| [`24_troubleshooting_the_connection_drops_after_roughly.txt`](chapter_14/24_troubleshooting_the_connection_drops_after_roughly.txt) | Troubleshooting |

### Chapter 15: Monitoring and Debugging Audio Pipelines

| File | Book section |
|---|---|
| [`01_logging_every_stage_with_audio_specific_detail.py`](chapter_15/01_logging_every_stage_with_audio_specific_detail.py) | Logging Every Stage, With Audio-Specific Detail |
| [`02_a_health_check_for_the_full_pipeline.py`](chapter_15/02_a_health_check_for_the_full_pipeline.py) | A Health Check for the Full Pipeline |
| [`03_detecting_silent_failures.sql`](chapter_15/03_detecting_silent_failures.sql) | Detecting Silent Failures |
| [`04_detecting_silent_failures.py`](chapter_15/04_detecting_silent_failures.py) | Detecting Silent Failures |
| [`05_a_simple_audio_debugging_endpoint.py`](chapter_15/05_a_simple_audio_debugging_endpoint.py) | A Simple Audio Debugging Endpoint |
| [`06_monitoring_resource_usage_during_active_sessions.sh`](chapter_15/06_monitoring_resource_usage_during_active_sessions.sh) | Monitoring Resource Usage During Active Sessions |
| [`07_metrics.py`](chapter_15/07_metrics.py) | A Complete metrics.py, Assembled |
| [`08_a_complete_dashboard_endpoint.py`](chapter_15/08_a_complete_dashboard_endpoint.py) | A Complete Dashboard Endpoint |
| [`09_a_note_on_setting_up_alerts.py`](chapter_15/09_a_note_on_setting_up_alerts.py) | A Note on Setting Up Alerts |
| [`10_a_complete_turn_metrics_recording_function.py`](chapter_15/10_a_complete_turn_metrics_recording_function.py) | A Complete Turn-Metrics Recording Function |
| [`11_a_complete_log_rotation_configuration.sh`](chapter_15/11_a_complete_log_rotation_configuration.sh) | A Complete Log Rotation Configuration |
| [`12_a_complete_log_rotation_configuration.txt`](chapter_15/12_a_complete_log_rotation_configuration.txt) | A Complete Log Rotation Configuration |
| [`13_uptime_check.sh`](chapter_15/13_uptime_check.sh) | A Complete Uptime Tracking Script |
| [`14_troubleshooting_the_empty_transcript_rate_is.txt`](chapter_15/14_troubleshooting_the_empty_transcript_rate_is.txt) | Troubleshooting |
| [`15_troubleshooting_the_health_check_reports_whisper.txt`](chapter_15/15_troubleshooting_the_health_check_reports_whisper.txt) | Troubleshooting |

### Chapter 16: A Complete Project: Your Private Voice Assistant

| File | Book section |
|---|---|
| [`01_assembling_the_project_structure.txt`](chapter_16/01_assembling_the_project_structure.txt) | Assembling the Project Structure |
| [`02_backup.sh`](chapter_16/02_backup.sh) | Backing Up a Voice Assistant |
| [`03_backing_up_a_voice_assistant.sh`](chapter_16/03_backing_up_a_voice_assistant.sh) | Backing Up a Voice Assistant |
| [`04_test_full_system.py`](chapter_16/04_test_full_system.py) | A Complete Test Suite for the Whole Project |
| [`05_a_full_deployment_walkthrough_start_to_finish.txt`](chapter_16/05_a_full_deployment_walkthrough_start_to_finish.txt) | A Full Deployment Walkthrough, Start to Finish |
| [`06_a_complete_requirementstxt.sh`](chapter_16/06_a_complete_requirementstxt.sh) | A Complete requirements.txt |
| [`07_a_complete_requirementstxt.sh`](chapter_16/07_a_complete_requirementstxt.sh) | A Complete requirements.txt |
| [`08_main.py`](chapter_16/08_main.py) | A Complete Reference Implementation: main.py |
| [`09_final_verification.sh`](chapter_16/09_final_verification.sh) | A Complete Post-Deployment Verification Report |
| [`10_VERSION.md`](chapter_16/10_VERSION.md) | A Complete Version Tracking File |
| [`11_a_complete_onboarding_script_for_new_users.py`](chapter_16/11_a_complete_onboarding_script_for_new_users.py) | A Complete Onboarding Script for New Users |
| [`12_troubleshooting_the_end_to_end_experience_feels.txt`](chapter_16/12_troubleshooting_the_end_to_end_experience_feels.txt) | Troubleshooting |
| [`13_troubleshooting_restoring_from_backup_leaves_voice.sh`](chapter_16/13_troubleshooting_restoring_from_backup_leaves_voice.sh) | Troubleshooting |

### Appendix A: Command Reference

| File | Book section |
|---|---|
| [`01_chapter_2_vps_and_ollama.sh`](appendix_a/01_chapter_2_vps_and_ollama.sh) | Chapter 2 — VPS and Ollama |
| [`02_chapter_4_whisper.sh`](appendix_a/02_chapter_4_whisper.sh) | Chapter 4 — Whisper |
| [`03_chapter_5_piper.sh`](appendix_a/03_chapter_5_piper.sh) | Chapter 5 — Piper |
| [`04_chapter_78_browser_interface_and_streaming.sh`](appendix_a/04_chapter_78_browser_interface_and_streaming.sh) | Chapter 7–8 — Browser Interface and Streaming |
| [`05_chapter_14_deployment.sh`](appendix_a/05_chapter_14_deployment.sh) | Chapter 14 — Deployment |
| [`06_chapter_1516_monitoring_and_backups.sh`](appendix_a/06_chapter_1516_monitoring_and_backups.sh) | Chapter 15–16 — Monitoring and Backups |
| [`07_chapter_3_sizing.sh`](appendix_a/07_chapter_3_sizing.sh) | Chapter 3 — Sizing |
| [`08_chapter_6_prototype_testing.sh`](appendix_a/08_chapter_6_prototype_testing.sh) | Chapter 6 — Prototype Testing |
| [`09_chapter_11_latency.sh`](appendix_a/09_chapter_11_latency.sh) | Chapter 11 — Latency |
| [`10_chapter_13_tools.sh`](appendix_a/10_chapter_13_tools.sh) | Chapter 13 — Tools |

### Appendix B: Reusable Code Patterns

| File | Book section |
|---|---|
| [`01_whisper_transcription_chapter_4.py`](appendix_b/01_whisper_transcription_chapter_4.py) | Whisper Transcription (Chapter 4) |
| [`02_piper_synthesis_chapter_5.py`](appendix_b/02_piper_synthesis_chapter_5.py) | Piper Synthesis (Chapter 5) |
| [`03_the_voice_system_prompt_chapter_6.py`](appendix_b/03_the_voice_system_prompt_chapter_6.py) | The Voice System Prompt (Chapter 6) |
| [`04_database_schema_chapter_10.sql`](appendix_b/04_database_schema_chapter_10.sql) | Database Schema (Chapter 10) |
| [`05_nginx_websocket_proxy_chapter_14.conf`](appendix_b/05_nginx_websocket_proxy_chapter_14.conf) | Nginx WebSocket Proxy (Chapter 14) |

### Appendix C: Master Troubleshooting Reference

| File | Book section |
|---|---|
| [`01_chapter_2_vps_setup_locked_out_after_disabling.txt`](appendix_c/01_chapter_2_vps_setup_locked_out_after_disabling.txt) | Chapter 2 — VPS Setup |
| [`02_chapter_2_vps_setup_ffmpeg_version_reports_command.sh`](appendix_c/02_chapter_2_vps_setup_ffmpeg_version_reports_command.sh) | Chapter 2 — VPS Setup |
| [`03_chapter_4_whisper_transcription_is_extremely_slow.txt`](appendix_c/03_chapter_4_whisper_transcription_is_extremely_slow.txt) | Chapter 4 — Whisper |
| [`04_chapter_4_whisper_the_transcript_is_empty_for.txt`](appendix_c/04_chapter_4_whisper_the_transcript_is_empty_for.txt) | Chapter 4 — Whisper |
| [`05_chapter_5_piper_piper_produces_no_audio_or_an.txt`](appendix_c/05_chapter_5_piper_piper_produces_no_audio_or_an.txt) | Chapter 5 — Piper |
| [`06_chapter_7_browser_audio_no_microphone_permission.txt`](appendix_c/06_chapter_7_browser_audio_no_microphone_permission.txt) | Chapter 7 — Browser Audio |
| [`07_chapter_8_websocket_streaming_audio_plays_back.txt`](appendix_c/07_chapter_8_websocket_streaming_audio_plays_back.txt) | Chapter 8 — WebSocket Streaming |
| [`08_chapter_14_deployment_websocket_works_locally_but.sh`](appendix_c/08_chapter_14_deployment_websocket_works_locally_but.sh) | Chapter 14 — Deployment |
| [`09_chapter_14_deployment_the_connection_drops_after.txt`](appendix_c/09_chapter_14_deployment_the_connection_drops_after.txt) | Chapter 14 — Deployment |

## Disclaimer

These examples are provided for readers of the book. Review every command and script before running it on your own server, especially the ones that use `sudo`, change the firewall or SSH settings, or open the assistant to the internet.
