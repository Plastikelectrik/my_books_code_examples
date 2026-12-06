@mcp.tool()
def read_file(path: str) -> str:
    """Read the contents of a file within the agent's workspace."""
    try:
        safe_path = resolve_safe_path(path)
        with open(safe_path) as f:
            return f.read()
    except SandboxViolation as e:
        return f"Error: {e}"
    except FileNotFoundError:
        return f"Error: file not found: {path}"

@mcp.tool()
def write_file(path: str, content: str) -> str:
    """Write content to a file within the agent's workspace."""
    try:
        safe_path = resolve_safe_path(path)
        os.makedirs(os.path.dirname(safe_path), exist_ok=True)
        with open(safe_path, "w") as f:
            f.write(content)
        return f"Wrote {len(content)} characters to {path}"
    except SandboxViolation as e:
        return f"Error: {e}"
