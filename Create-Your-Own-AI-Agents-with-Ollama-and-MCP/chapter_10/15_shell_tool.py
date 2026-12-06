# shell_tool.py — complete
import subprocess

ALLOWED_COMMANDS = {"ls", "cat", "grep", "wc", "head", "tail", "find"}

def run_safe_command(command_str, sandbox_root, timeout=10):
    parts = command_str.split()
    if not parts:
        return "Error: empty command"
    if parts[0] not in ALLOWED_COMMANDS:
        return f"Error: command '{parts[0]}' is not allowed"
    try:
        result = subprocess.run(
            parts, cwd=sandbox_root, capture_output=True, text=True, timeout=timeout,
        )
        output = result.stdout or result.stderr
        return output[:5000]  # cap output size, same discipline as web page truncation
    except subprocess.TimeoutExpired:
        return "Error: command timed out"
    except Exception as e:
        return f"Error: {e}"

run_command_tool_def = {
    "type": "function",
    "function": {
        "name": "run_command",
        "description": "Run a safe, read-only shell command (ls, cat, grep, wc, head, tail, find) in the sandbox.",
        "parameters": {
            "type": "object",
            "properties": {"command": {"type": "string"}},
            "required": ["command"],
        },
    },
}
