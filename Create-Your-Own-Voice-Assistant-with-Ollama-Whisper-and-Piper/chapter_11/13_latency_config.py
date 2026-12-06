# latency_config.py
LATENCY_SETTINGS = {
    "whisper_model_size": "base",       # Ch.4 — smaller = faster, less accurate
    "whisper_compute_type": "int8",     # Ch.4 — int8 for CPU speed
    "ollama_keep_alive": "30m",         # Ch.11 — avoids reload delay
    "piper_server_mode": True,          # Ch.11 — avoids subprocess startup cost
    "partial_transcribe_interval": 1.0, # Ch.9 — responsiveness vs. CPU trade-off
    "streaming_synthesis": True,        # Ch.11 — biggest single latency win
}
