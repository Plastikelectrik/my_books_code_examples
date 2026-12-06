# tools/notes.py
def register_notes_tools(mcp):
    @mcp.tool()
    def add_note(title: str, content: str) -> str:
        # ...implementation
        pass
    @mcp.tool()
    def list_notes() -> list[str]:
        # ...implementation
        pass

# server.py
from mcp.server.fastmcp import FastMCP
from tools.notes import register_notes_tools

mcp = FastMCP("notes-server")
register_notes_tools(mcp)
mcp.run()
