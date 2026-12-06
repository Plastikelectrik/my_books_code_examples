@mcp.resource("notes://all")
def all_notes_resource() -> str:
    # All saved notes, concatenated, available as a readable resource.
    import os
    os.makedirs("notes", exist_ok=True)
    parts = []
    for filename in os.listdir("notes"):
        with open(f"notes/{filename}") as f:
            parts.append(f"# {filename}\n{f.read()}")
    return "\n\n".join(parts)
