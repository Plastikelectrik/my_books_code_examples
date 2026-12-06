# full_model_comparison.py
import time, requests

MODELS = ["llama3.2:1b", "llama3.2:3b", "qwen2.5:3b"]
TEST_PROMPTS = [
    "What's the capital of France?",
    "Give me a two-sentence summary of photosynthesis.",
    "What time zone is Tokyo in?",
]

def compare_all_models():
    print(f"{'Model':<16} {'Avg Time':<10} {'Sample Reply'}")
    for model in MODELS:
        times = []
        sample = ""
        for prompt in TEST_PROMPTS:
            start = time.time()
            r = requests.post("http://127.0.0.1:11434/api/generate",
                json={"model": model, "prompt": prompt, "stream": False}).json()
            times.append(time.time() - start)
            sample = r["response"][:50]
        avg = sum(times) / len(times)
        print(f"{model:<16} {avg:<10.2f} {sample}")

compare_all_models()
