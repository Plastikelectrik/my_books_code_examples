def run_agent(goal, max_steps=8):
    # Working memory for this run only — cleared when the function returns
    messages = [
        {"role": "system", "content": "You are a helpful agent."},
        {"role": "user", "content": goal},
    ]
    for step in range(max_steps):  # hard safety-net stopping condition
        response = requests.post(
            f"{OLLAMA_URL}/api/chat",
            json={"model": MODEL, "messages": messages, "tools": TOOL_DEFS, "stream": False},
        ).json()
        message = response["message"]  # the model's Thought (and possibly an Action)
        messages.append(message)  # must append before the tool result, preserving order

        if message.get("tool_calls"):  # the model chose to act
            for call in message["tool_calls"]:
                name = call["function"]["name"]
                args = call["function"]["arguments"]
                if isinstance(args, str):
                    args = json.loads(args)
                result = TOOLS[name](**args) if name in TOOLS else f"Error: unknown tool {name}"
                messages.append({"role": "tool", "content": str(result)})  # the Observation
            continue  # loop again so the model can see the observation

        return message["content"]  # natural stopping condition: no tool call means done
    return "Agent stopped: reached maximum steps."  # safety-net stopping condition fired
