def resolve_safe_path(user_path):
    candidate = os.path.abspath(os.path.join(SANDBOX_ROOT, user_path))
    if not candidate.startswith(SANDBOX_ROOT + os.sep) and candidate != SANDBOX_ROOT:
        raise SandboxViolation(f"Path escapes sandbox: {user_path}")
    return candidate
