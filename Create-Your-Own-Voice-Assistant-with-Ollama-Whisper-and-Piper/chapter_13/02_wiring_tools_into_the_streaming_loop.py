def get_final_reply(history, tools, tool_defs, max_steps=4):
    """Resolve any tool calls first, returning only the final spoken reply."""
    for step in range(max_steps):
        response = requests.post(f"{OLLAMA_URL}/api/chat", json={
            "model": MODEL, "messages": history, "tools": tool_defs, "stream": False,
        }).json()
        message = response["message"]
        history.append(message)
        if message.get("tool_calls"):
            for call in message["tool_calls"]:
                name = call["function"]["name"]
                args = call["function"]["arguments"]
                if isinstance(args, str):
                    args = json.loads(args)
                result = tools[name](**args) if name in tools else "Error: unknown tool"
                history.append({"role": "tool", "content": str(result)})
            continue
        return message["content"]
    return "I wasn't able to complete that."
