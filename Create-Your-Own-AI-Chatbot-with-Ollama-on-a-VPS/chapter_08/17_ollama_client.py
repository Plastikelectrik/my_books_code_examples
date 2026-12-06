# ollama_client.py
import requests

class OllamaClient:
    def __init__(self, base_url="http://127.0.0.1:11434", model="llama3.1:8b"):
        self.base_url = base_url
        self.model = model

    def chat(self, messages, stream=False):
        r = requests.post(
            f"{self.base_url}/api/chat",
            json={"model": self.model, "messages": messages, "stream": stream},
            timeout=60,
        )
        r.raise_for_status()
        return r.json()["message"]["content"]

    def embed(self, text):
        r = requests.post(
            f"{self.base_url}/api/embeddings",
            json={"model": "nomic-embed-text", "prompt": text},
        )
        return r.json()["embedding"]
