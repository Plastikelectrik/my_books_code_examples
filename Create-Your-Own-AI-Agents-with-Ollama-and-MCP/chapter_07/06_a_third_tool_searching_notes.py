@mcp.tool()
def search_notes(query: str) -> list[str]:
    """Search saved notes for a query string, returning matching titles."""
    import os
    os.makedirs("notes", exist_ok=True)
    matches = []
    for filename in os.listdir("notes"):
        with open(f"notes/{filename}") as f:
            if query.lower() in f.read().lower():
                matches.append(filename.removesuffix(".txt"))
    return matches
