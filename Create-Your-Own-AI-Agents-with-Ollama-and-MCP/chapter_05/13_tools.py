# tools.py — complete, combining this chapter's examples
import ast, operator
from datetime import datetime
from zoneinfo import ZoneInfo

SAFE_OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
            ast.Div: operator.truediv, ast.Pow: operator.pow, ast.USub: operator.neg}

def safe_eval(node):
    if isinstance(node, ast.Constant):
        return node.value
    if isinstance(node, ast.BinOp):
        return SAFE_OPS[type(node.op)](safe_eval(node.left), safe_eval(node.right))
    if isinstance(node, ast.UnaryOp):
        return SAFE_OPS[type(node.op)](safe_eval(node.operand))
    raise ValueError("Unsupported expression")

def calculator(expression):
    try:
        return str(safe_eval(ast.parse(expression, mode="eval").body))
    except Exception as e:
        return f"Error: {e}"

def get_time(timezone="UTC"):
    try:
        return datetime.now(ZoneInfo(timezone)).strftime("%Y-%m-%d %H:%M:%S %Z")
    except Exception as e:
        return f"Error: {e}"

TOOLS = {"calculator": calculator, "get_time": get_time}
