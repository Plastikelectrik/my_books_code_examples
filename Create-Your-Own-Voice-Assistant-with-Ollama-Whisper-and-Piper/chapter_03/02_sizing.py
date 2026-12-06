# sizing.py
def estimate_voice_pipeline_ram(ollama_params_b, whisper_size="base", piper_quality="medium"):
    ollama_gb = ollama_params_b * 0.65
    whisper_gb = {"tiny": 0.15, "base": 0.3, "small": 0.9, "medium": 2.5}.get(whisper_size, 0.3)
    piper_gb = {"low": 0.1, "medium": 0.2, "high": 0.4}.get(piper_quality, 0.2)
    overhead_gb = 1.5
    total = ollama_gb + whisper_gb + piper_gb + overhead_gb
    return round(total, 1)

print(estimate_voice_pipeline_ram(3, "base", "medium"))    # this book's default
print(estimate_voice_pipeline_ram(7, "small", "high"))     # a higher-quality alternative
