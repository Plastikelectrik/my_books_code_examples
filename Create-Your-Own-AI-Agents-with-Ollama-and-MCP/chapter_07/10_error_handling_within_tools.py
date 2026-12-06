@mcp.tool()
def add_note(title: str, content: str) -> str:
    # Save a note with a title and content.
    try:
        if not title.strip():
            return "Error: title cannot be empty"
        if len(content) > 100_000:
            return "Error: content exceeds maximum size"
        with open(f"notes/{title}.txt", "w") as f:
            f.write(content)
        return f"Saved note: {title}"
    except OSError as e:
        return f"Error: could not write note — {e}"
