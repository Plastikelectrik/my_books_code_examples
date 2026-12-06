# sandbox.py
import os

SANDBOX_ROOT = os.path.abspath(os.path.expanduser("~/agent-workspace"))
os.makedirs(SANDBOX_ROOT, exist_ok=True)

class SandboxViolation(Exception):
    pass

def resolve_safe_path(user_path):
    """Resolve a user-supplied path and confirm it stays inside the sandbox."""
    candidate = os.path.abspath(os.path.join(SANDBOX_ROOT, user_path))
    if not candidate.startswith(SANDBOX_ROOT + os.sep) and candidate != SANDBOX_ROOT:
        raise SandboxViolation(f"Path escapes sandbox: {user_path}")
    return candidate
