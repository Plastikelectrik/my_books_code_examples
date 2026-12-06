import asyncio, json, requests

OLLAMA_URL = "http://127.0.0.1:11434"
MODEL = "qwen2.5:7b"

async def run_mcp_agent(goal, server_script, max_steps=8):
    session = await get_mcp_tools_and_session(server_script)
    mcp_tools = await list_tools(session)
    ollama_tools = [mcp_tool_to_ollama_format(t) for t in mcp_tools]

    messages = [
        {"role": "system", "content": "You are a helpful agent. Use tools when needed."},
        {"role": "user", "content": goal},
    ]

    for step in range(max_steps):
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
                result = await call_mcp_tool(session, name, args)
                messages.append({"role": "tool", "content": result})
            continue

        return message["content"]
    return "Agent stopped: reached maximum steps."

goal = "Save a note titled 'reminder' with content 'call the dentist', then list all notes."
print(asyncio.run(run_mcp_agent(goal, "~/mcp-server/server.py")))
