# server.py
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("notes-server")

@mcp.tool()
def add_note(title: str, content: str) -> str:
    """Save a note with a title and content."""
    with open(f"notes/{title}.txt", "w") as f:
        f.write(content)
    return f"Saved note: {title}"

@mcp.tool()
def list_notes() -> list[str]:
    """List the titles of all saved notes."""
    import os
    os.makedirs("notes", exist_ok=True)
    return [f.removesuffix(".txt") for f in os.listdir("notes")]

if __name__ == "__main__":
    mcp.run()
