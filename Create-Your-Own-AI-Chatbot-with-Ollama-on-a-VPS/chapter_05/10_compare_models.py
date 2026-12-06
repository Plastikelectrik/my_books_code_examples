# compare_models.py
import requests, time

MODELS = ["llama3.1:8b", "qwen2.5:3b"]
PROMPTS = [
    "Explain recursion to a beginner programmer in three sentences.",
    "Write a haiku about self-hosted software.",
    "What are two trade-offs of running an AI model on a CPU instead of a GPU?",
]

for model in MODELS:
    print(f"\n=== {model} ===")
    for prompt in PROMPTS:
        start = time.time()
        r = requests.post(
            "http://127.0.0.1:11434/api/generate",
            json={"model": model, "prompt": prompt, "stream": False},
        )
        elapsed = time.time() - start
        data = r.json()
        tokens = data.get("eval_count", 0)
        print(f"  [{elapsed:.1f}s, {tokens/elapsed:.1f} tok/s] {prompt[:40]}...")
        print(f"    {data['response'][:120]}...")
