async def run_guarded_agent(goal, server_script, max_steps=12):
    session = await get_mcp_tools_and_session(server_script)
    mcp_tools = await list_tools(session)
    ollama_tools = [mcp_tool_to_ollama_format(t) for t in mcp_tools]

    messages = [
        {"role": "system", "content": SAFE_SYSTEM_PROMPT},
        {"role": "user", "content": goal},
    ]
    for step in range(max_steps):
        if detect_repetition(messages):
            messages.append({"role": "user", "content": "You appear stuck in a loop. Try a different approach."})

        response = requests.post(
            f"{OLLAMA_URL}/api/chat",
            json={"model": MODEL, "messages": messages, "tools": ollama_tools, "stream": False},
        ).json()
        message = response["message"]
        messages.append(message)

        if message.get("tool_calls"):
            for call in message["tool_calls"]:
                name = call["function"]["name"]
                args = call["function"]["arguments"]
                if isinstance(args, str):
                    args = json.loads(args)
                if name in REQUIRES_APPROVAL:
                    result = "Action requires approval — not yet implemented in this async context."
                else:
                    result = await call_mcp_tool(session, name, args)
                messages.append({"role": "tool", "content": str(result)})
            continue
        return message["content"]
    return "Agent stopped: reached maximum steps."
