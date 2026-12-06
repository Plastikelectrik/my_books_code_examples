# combined_benchmark.py
import time, requests
from faster_whisper import WhisperModel

def benchmark_whisper(audio_path, sizes=["tiny", "base", "small"]):
    results = {}
    for size in sizes:
        model = WhisperModel(size, device="cpu", compute_type="int8")
        start = time.time()
        list(model.transcribe(audio_path)[0])
        results[size] = time.time() - start
    return results

def benchmark_ollama(prompt, models=["llama3.2:3b", "llama3.2:1b"]):
    results = {}
    for model in models:
        start = time.time()
        requests.post("http://127.0.0.1:11434/api/generate",
            json={"model": model, "prompt": prompt, "stream": False})
        results[model] = time.time() - start
    return results

if __name__ == "__main__":
    print("Whisper:", benchmark_whisper("test.wav"))
    print("Ollama:", benchmark_ollama("Say hello in one sentence."))
