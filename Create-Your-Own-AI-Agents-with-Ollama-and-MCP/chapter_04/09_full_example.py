# full_example.py
import requests, json, ast, operator
from datetime import datetime
from zoneinfo import ZoneInfo

OLLAMA_URL = "http://127.0.0.1:11434"
MODEL = "qwen2.5:7b"

SAFE_OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}
def safe_eval(node):
    if isinstance(node, ast.Constant):
        return node.value
    if isinstance(node, ast.BinOp):
        return SAFE_OPS[type(node.op)](safe_eval(node.left), safe_eval(node.right))
    raise ValueError("Unsupported")

def calculator(expression):
    try:
        return str(safe_eval(ast.parse(expression, mode="eval").body))
    except Exception as e:
        return f"Error: {e}"

def get_time(timezone="UTC"):
    return datetime.now(ZoneInfo(timezone)).strftime("%Y-%m-%d %H:%M:%S %Z")

TOOLS = {"calculator": calculator, "get_time": get_time}
TOOL_DEFS = [
    {"type": "function", "function": {"name": "calculator", "description": "Evaluate a math expression",
     "parameters": {"type": "object", "properties": {"expression": {"type": "string"}}, "required": ["expression"]}}},
    {"type": "function", "function": {"name": "get_time", "description": "Get current time in a timezone",
     "parameters": {"type": "object", "properties": {"timezone": {"type": "string"}}, "required": []}}},
]

def run_agent(goal, max_steps=8):
    messages = [{"role": "system", "content": "You are a helpful agent."}, {"role": "user", "content": goal}]
    for step in range(max_steps):
        r = requests.post(f"{OLLAMA_URL}/api/chat",
            json={"model": MODEL, "messages": messages, "tools": TOOL_DEFS, "stream": False}).json()
        message = r["message"]
        messages.append(message)
        if message.get("tool_calls"):
            for call in message["tool_calls"]:
                name = call["function"]["name"]
                args = call["function"]["arguments"]
                if isinstance(args, str):
                    args = json.loads(args)
                result = TOOLS[name](**args)
                messages.append({"role": "tool", "content": str(result)})
            continue
        return message["content"]
    return "Max steps reached"

if __name__ == "__main__":
    print(run_agent("What is 234 * 5, and what time is it in UTC?"))
