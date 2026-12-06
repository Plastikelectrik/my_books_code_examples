# mcp_cli.py
import asyncio, sys
from mcp_client import get_mcp_tools_and_session, list_tools, call_mcp_tool

async def main():
    session = await get_mcp_tools_and_session(sys.argv[1])
    tools = await list_tools(session)
    print("Available tools:", [t.name for t in tools])
    if len(sys.argv) > 2:
        result = await call_mcp_tool(session, sys.argv[2], {})
        print("Result:", result)

asyncio.run(main())
