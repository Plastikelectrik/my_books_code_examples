import requests

response = requests.post(
    "http://127.0.0.1:11434/api/chat",
    json={
        "model": "llama3.1:8b",
        "messages": [{"role": "user", "content": "Say hello in five words."}],
        "stream": False,
    },
)
print(response.json()["message"]["content"])
