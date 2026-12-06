ORCHESTRATOR_TOOLS = {
    "research_agent": research_fn,
    "writer_agent": writer_fn,
    "reviewer_agent": reviewer_fn,
}
ORCHESTRATOR_TOOL_DEFS = [research_def, writer_def, reviewer_def]

def run_orchestrator(goal, max_steps=10):
    messages = [
        {"role": "system", "content": (
            "You are an orchestrator. Break the goal into subtasks and delegate "
            "each to the appropriate specialist: research_agent, writer_agent, "
            "or reviewer_agent. Use their outputs to assemble a final result."
        )},
        {"role": "user", "content": goal},
    ]
    for step in range(max_steps):
        response = requests.post(
            f"{OLLAMA_URL}/api/chat",
            json={"model": MODEL, "messages": messages, "tools": ORCHESTRATOR_TOOL_DEFS, "stream": False},
        ).json()
        message = response["message"]
        messages.append(message)
        if message.get("tool_calls"):
            for call in message["tool_calls"]:
                name = call["function"]["name"]
                args = call["function"]["arguments"]
                if isinstance(args, str):
                    args = json.loads(args)
                result = ORCHESTRATOR_TOOLS[name](**args)
                messages.append({"role": "tool", "content": str(result)})
            continue
        return message["content"]
    return "Orchestrator stopped: reached maximum steps."

print(run_orchestrator("Research the health benefits of green tea, write a short summary, and have it reviewed for accuracy."))
