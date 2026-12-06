from ollama_client import OllamaClient
client = OllamaClient()
print(client.chat([{"role": "user", "content": "hello"}]))
