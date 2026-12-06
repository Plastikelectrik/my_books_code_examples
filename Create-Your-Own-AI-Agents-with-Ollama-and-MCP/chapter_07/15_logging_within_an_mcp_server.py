import sys

def server_log(message):
    print(message, file=sys.stderr)  # never print() to stdout in an stdio-transport server

@mcp.tool()
def add_note(title: str, content: str) -> str:
    server_log(f"add_note called with title={title}")
    # ...rest of implementation
