import subprocess

ALLOWED_COMMANDS = {"ls", "cat", "grep", "wc", "head", "tail", "find"}

def run_safe_command(command_str):
    parts = command_str.split()
    if not parts:
        return "Error: empty command"
    if parts[0] not in ALLOWED_COMMANDS:
        return f"Error: command '{parts[0]}' is not in the allowed list"
    try:
        result = subprocess.run(
            parts, cwd=SANDBOX_ROOT, capture_output=True, text=True,
            timeout=10,
        )
        return result.stdout or result.stderr
    except subprocess.TimeoutExpired:
        return "Error: command timed out"
