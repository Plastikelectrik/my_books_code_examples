# sandbox.py — complete
import os, subprocess

SANDBOX_ROOT = os.path.abspath(os.path.expanduser("~/agent-workspace"))
os.makedirs(SANDBOX_ROOT, exist_ok=True)
ALLOWED_COMMANDS = {"ls", "cat", "grep", "wc", "head", "tail", "find"}

class SandboxViolation(Exception):
    pass

def resolve_safe_path(user_path):
    candidate = os.path.realpath(os.path.join(SANDBOX_ROOT, user_path))
    real_root = os.path.realpath(SANDBOX_ROOT)
    if not candidate.startswith(real_root + os.sep) and candidate != real_root:
        raise SandboxViolation(f"Path escapes sandbox: {user_path}")
    return candidate

def read_file(path):
    try:
        with open(resolve_safe_path(path)) as f:
            return f.read()
    except (SandboxViolation, FileNotFoundError) as e:
        return f"Error: {e}"

def write_file(path, content):
    try:
        safe_path = resolve_safe_path(path)
        os.makedirs(os.path.dirname(safe_path), exist_ok=True)
        with open(safe_path, "w") as f:
            f.write(content)
        return f"Wrote {len(content)} characters to {path}"
    except SandboxViolation as e:
        return f"Error: {e}"
