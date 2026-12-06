# orchestrator.py — complete (abbreviated for space)
import requests, json

OLLAMA_URL = "http://127.0.0.1:11434"
MODEL = "qwen2.5:7b"
MAX_DELEGATIONS_PER_JOB = 8

def make_subagent_tool(name, description, system_prompt, tools, tool_defs):
    def run_subagent(task):
        messages = [{"role": "system", "content": system_prompt}, {"role": "user", "content": task}]
        for step in range(6):
            r = requests.post(f"{OLLAMA_URL}/api/chat",
                json={"model": MODEL, "messages": messages, "tools": tool_defs, "stream": False}).json()
            message = r["message"]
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
        return "Sub-agent stopped: max steps."
    tool_def = {"type": "function", "function": {"name": name, "description": description,
        "parameters": {"type": "object", "properties": {"task": {"type": "string"}}, "required": ["task"]}}}
    return run_subagent, tool_def
