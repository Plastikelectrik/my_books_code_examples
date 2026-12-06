for step in range(max_steps):
    response = requests.post(f"{OLLAMA_URL}/api/chat",
        json={"model": MODEL, "messages": messages, "tools": tools, "stream": False}).json()
    message = response["message"]
    messages.append(message)
    if message.get("tool_calls"):
        for call in message["tool_calls"]:
            pass  # dispatch to the right tool, append a "tool" role message
        continue
    return message["content"]
