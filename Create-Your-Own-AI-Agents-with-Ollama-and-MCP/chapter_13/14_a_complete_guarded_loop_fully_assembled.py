def run_fully_guarded_agent(goal, tools, tool_defs, max_steps=12):
    check_kill_switch()
    messages = [{"role": "system", "content": SAFE_SYSTEM_PROMPT}, {"role": "user", "content": goal}]
    for step in range(max_steps):
        check_kill_switch()
        if detect_repetition(messages):
            messages.append({"role": "user", "content": "You appear stuck. Try a different approach."})

        response = requests.post(f"{OLLAMA_URL}/api/chat",
            json={"model": MODEL, "messages": messages, "tools": tool_defs, "stream": False}).json()
        message = response["message"]
        messages.append(message)
        log_step(goal, step, message)

        if message.get("tool_calls"):
            for call in message["tool_calls"]:
                name = call["function"]["name"]
                args = call["function"]["arguments"]
                if isinstance(args, str):
                    args = json.loads(args)
                if name in GUARDRAIL_POLICY["requires_approval"]:
                    result = "Action flagged for approval — see Chapter 14 for the async version"
                else:
                    result = tools[name](**args) if name in tools else f"Error: unknown tool {name}"
                messages.append({"role": "tool", "content": str(result)})
            continue
        return message["content"]
    return "Agent stopped: reached maximum steps."
