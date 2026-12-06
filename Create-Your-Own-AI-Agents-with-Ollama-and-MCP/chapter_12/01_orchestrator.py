# orchestrator.py
def make_subagent_tool(name, description, system_prompt, tools, tool_defs):
    """Wraps a complete sub-agent as a single callable tool for an orchestrator."""
    def run_subagent(task: str) -> str:
        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": task},
        ]
        for step in range(6):
            response = requests.post(
                f"{OLLAMA_URL}/api/chat",
                json={"model": MODEL, "messages": messages, "tools": tool_defs, "stream": False},
            ).json()
            message = response["message"]
            messages.append(message)
            if message.get("tool_calls"):
                for call in message["tool_calls"]:
                    tname = call["function"]["name"]
                    args = call["function"]["arguments"]
                    if isinstance(args, str):
                        args = json.loads(args)
                    result = tools[tname](**args) if tname in tools else f"Error: unknown tool {tname}"
                    messages.append({"role": "tool", "content": str(result)})
                continue
            return message["content"]
        return "Sub-agent stopped: reached maximum steps."

    tool_def = {
        "type": "function",
        "function": {
            "name": name,
            "description": description,
            "parameters": {
                "type": "object",
                "properties": {"task": {"type": "string", "description": "The specific task to hand off"}},
                "required": ["task"],
            },
        },
    }
    return run_subagent, tool_def
