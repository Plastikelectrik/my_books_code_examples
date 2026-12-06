def resolve_safe_path_strict(user_path):
    candidate = os.path.realpath(os.path.join(SANDBOX_ROOT, user_path))
    real_root = os.path.realpath(SANDBOX_ROOT)
    if not candidate.startswith(real_root + os.sep) and candidate != real_root:
        raise SandboxViolation(f"Path escapes sandbox: {user_path}")
    return candidate
