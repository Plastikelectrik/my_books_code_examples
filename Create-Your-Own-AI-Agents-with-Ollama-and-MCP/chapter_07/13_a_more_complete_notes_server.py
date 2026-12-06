@mcp.tool()
def update_note(title: str, content: str) -> str:
    """Update an existing note's content. Fails if the note doesn't exist."""
    import os
    path = f"notes/{title}.txt"
    if not os.path.exists(path):
        return f"Error: note '{title}' does not exist. Use add_note to create it first."
    with open(path, "w") as f:
        f.write(content)
    return f"Updated note: {title}"
