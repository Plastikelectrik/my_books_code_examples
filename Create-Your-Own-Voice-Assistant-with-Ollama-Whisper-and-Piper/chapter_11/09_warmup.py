# warmup.py
import numpy as np, requests

def warmup_all(whisper_model, ollama_url, model_name):
    print("Warming up Whisper...")
    silence = np.zeros(16000, dtype=np.float32)
    list(whisper_model.transcribe(silence)[0])

    print("Warming up Ollama...")
    requests.post(f"{ollama_url}/api/generate", json={
        "model": model_name, "prompt": "hello", "stream": False, "keep_alive": "30m",
    })

    print("Warmup complete.")
