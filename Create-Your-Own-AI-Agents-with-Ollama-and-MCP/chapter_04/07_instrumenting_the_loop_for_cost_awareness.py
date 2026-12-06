def run_agent_instrumented(goal, max_steps=8):
    call_count = 0
    messages = [{"role": "system", "content": "You are a helpful agent."}, {"role": "user", "content": goal}]
    for step in range(max_steps):
        call_count += 1
        response = requests.post(f"{OLLAMA_URL}/api/chat",
            json={"model": MODEL, "messages": messages, "tools": TOOL_DEFS, "stream": False}).json()
        message = response["message"]
        messages.append(message)
        if message.get("tool_calls"):
            for call in message["tool_calls"]:
                pass  # dispatch as before
            continue
        print(f"Completed in {call_count} model calls")
        return message["content"]
    return "Max steps reached"
