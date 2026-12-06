# minimal_loop.py
import requests, json

OLLAMA_URL = "http://127.0.0.1:11434"
MODEL = "qwen2.5:7b"

def fake_tool(query):
    return f"[fake result for: {query}]"

messages = [
    {"role": "system", "content": "You are a helpful agent. Use the search tool when you need information."},
    {"role": "user", "content": "What's the capital of Portugal?"},
]
tools = [{
    "type": "function",
    "function": {
        "name": "search",
        "description": "Search the web for information",
        "parameters": {
            "type": "object",
            "properties": {"query": {"type": "string"}},
            "required": ["query"],
        },
    },
}]

for step in range(5):  # a hard limit on iterations — see Chapter 13
    response = requests.post(
        f"{OLLAMA_URL}/api/chat",
        json={"model": MODEL, "messages": messages, "tools": tools, "stream": False},
    ).json()
    message = response["message"]
    messages.append(message)

    if message.get("tool_calls"):
        for call in message["tool_calls"]:
            args = call["function"]["arguments"]
            result = fake_tool(args.get("query", ""))
            messages.append({"role": "tool", "content": result})
        continue  # loop again — the model needs to see the observation

    print("Final answer:", message["content"])
    break
