import ast, operator

SAFE_OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}

def safe_eval(node):
    if isinstance(node, ast.Constant):
        return node.value
    if isinstance(node, ast.BinOp):
        return SAFE_OPS[type(node.op)](safe_eval(node.left), safe_eval(node.right))
    raise ValueError("Unsupported")

def calculate_spoken(expression):
    try:
        result = safe_eval(ast.parse(expression, mode="eval").body)
        return f"That's {result}."
    except Exception:
        return "I couldn't calculate that."

calc_tool = {
    "type": "function",
    "function": {"name": "calculate_spoken", "description": "Evaluate a math expression",
        "parameters": {"type": "object", "properties": {"expression": {"type": "string"}}, "required": ["expression"]}},
}
