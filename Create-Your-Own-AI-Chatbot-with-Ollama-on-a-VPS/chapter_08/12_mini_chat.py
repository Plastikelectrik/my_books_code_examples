# mini_chat.py
import requests, json, sys

OLLAMA_URL = "http://127.0.0.1:11434"
MODEL = "llama3.1:8b"
history = []

print(f"Chatting with {MODEL}. Type 'quit' to exit.\n")
while True:
    user_input = input("You: ")
    if user_input.lower() in ("quit", "exit"):
        break
    history.append({"role": "user", "content": user_input})

    print("AI: ", end="", flush=True)
    reply = ""
    with requests.post(
        f"{OLLAMA_URL}/api/chat",
        json={"model": MODEL, "messages": history, "stream": True},
        stream=True,
    ) as r:
        for line in r.iter_lines():
            if not line:
                continue
            chunk = json.loads(line)
            content = chunk.get("message", {}).get("content", "")
            print(content, end="", flush=True)
            reply += content
    print("\n")
    history.append({"role": "assistant", "content": reply})
