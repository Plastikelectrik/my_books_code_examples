# benchmark.py
import requests, time

start = time.time()
r = requests.post(
    "http://127.0.0.1:11434/api/generate",
    json={"model": "llama3.1:8b", "prompt": "Write a two-sentence summary of the water cycle.", "stream": False},
)
elapsed = time.time() - start
data = r.json()
tokens = data.get("eval_count", 0)
print(f"Elapsed: {elapsed:.2f}s, Tokens: {tokens}, Tokens/sec: {tokens/elapsed:.2f}")
