import re

@mcp.tool()
def add_note(title: str, content: str) -> str:
    """Save a note with a title and content."""
    if not re.match(r"^[\w\-]+$", title):
        return "Error: title must contain only letters, numbers, hyphens, and underscores."
    with open(f"notes/{title}.txt", "w") as f:
        f.write(content)
    return f"Saved note: {title}"
