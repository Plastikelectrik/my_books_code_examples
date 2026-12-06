# server.py — complete, combining this chapter's tools
from mcp.server.fastmcp import FastMCP
import os, re

mcp = FastMCP("notes-server")
os.makedirs("notes", exist_ok=True)

@mcp.tool()
def add_note(title: str, content: str) -> str:
    if not re.match(r"^[\w\-]+$", title):
        return "Error: invalid title"
    with open(f"notes/{title}.txt", "w") as f:
        f.write(content)
    return f"Saved note: {title}"

@mcp.tool()
def list_notes() -> list[str]:
    return [f.removesuffix(".txt") for f in os.listdir("notes")]

@mcp.tool()
def search_notes(query: str) -> list[str]:
    matches = []
    for filename in os.listdir("notes"):
        with open(f"notes/{filename}") as f:
            if query.lower() in f.read().lower():
                matches.append(filename.removesuffix(".txt"))
    return matches

if __name__ == "__main__":
    mcp.run()
