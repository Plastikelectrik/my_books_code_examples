TOOLS = {"calculator": calculator}
TOOL_DEFS = [calculator_tool]

def run_agent(goal, max_steps=8):
    messages = [
        {"role": "system", "content": "You are a helpful agent. Use tools when needed."},
        {"role": "user", "content": goal},
    ]
    for step in range(max_steps):
        response = requests.post(
            f"{OLLAMA_URL}/api/chat",
            json={"model": MODEL, "messages": messages, "tools": TOOL_DEFS, "stream": False},
        ).json()
        message = response["message"]
        messages.append(message)

        if message.get("tool_calls"):
            for call in message["tool_calls"]:
                name = call["function"]["name"]
                args = call["function"]["arguments"]
                if isinstance(args, str):
                    args = json.loads(args)
                if name in TOOLS:
                    result = TOOLS[name](**args)
                else:
                    result = f"Error: unknown tool {name}"
                messages.append({"role": "tool", "content": str(result)})
            continue

        return message["content"]
    return "Agent stopped: reached maximum steps without a final answer."
