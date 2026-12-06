# batch.py
import requests

prompts = ["Summarize: apples are red.", "Summarize: the sky is blue.", "Summarize: water boils at 100C."]

for p in prompts:
    r = requests.post(
        "http://127.0.0.1:11434/api/generate",
        json={"model": "llama3.1:8b", "prompt": p, "stream": False},
    )
    print(r.json()["response"])
