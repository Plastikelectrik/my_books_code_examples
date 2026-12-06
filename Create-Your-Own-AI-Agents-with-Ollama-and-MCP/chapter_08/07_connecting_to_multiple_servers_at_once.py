async def run_multi_server_agent(goal, server_scripts, max_steps=8):
    sessions = {}
    all_tools = []
    for script in server_scripts:
        session = await get_mcp_tools_and_session(script)
        tools = await list_tools(session)
        for t in tools:
            sessions[t.name] = session  # remember which server owns which tool
            all_tools.append(mcp_tool_to_ollama_format(t))

    messages = [
        {"role": "system", "content": "You are a helpful agent. Use tools when needed."},
        {"role": "user", "content": goal},
    ]
    for step in range(max_steps):
        response = requests.post(
            f"{OLLAMA_URL}/api/chat",
            json={"model": MODEL, "messages": messages, "tools": all_tools, "stream": False},
        ).json()
        message = response["message"]
        messages.append(message)
        if message.get("tool_calls"):
            for call in message["tool_calls"]:
                name = call["function"]["name"]
                args = call["function"]["arguments"]
                if isinstance(args, str):
                    args = json.loads(args)
                result = await call_mcp_tool(sessions[name], name, args)
                messages.append({"role": "tool", "content": result})
            continue
        return message["content"]
    return "Agent stopped: reached maximum steps."
