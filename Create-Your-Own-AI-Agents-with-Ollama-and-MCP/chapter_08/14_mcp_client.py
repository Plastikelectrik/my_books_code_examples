# mcp_client.py — complete
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client
import json

async def get_mcp_tools_and_session(server_script):
    params = StdioServerParameters(command="python3", args=[server_script])
    stdio_transport = stdio_client(params)
    read, write = await stdio_transport.__aenter__()
    session = ClientSession(read, write)
    await session.__aenter__()
    await session.initialize()
    return session

async def list_tools(session):
    result = await session.list_tools()
    return result.tools

def mcp_tool_to_ollama_format(mcp_tool):
    return {"type": "function", "function": {
        "name": mcp_tool.name, "description": mcp_tool.description or "",
        "parameters": mcp_tool.inputSchema}}

async def call_mcp_tool(session, name, arguments, timeout=15):
    import asyncio
    try:
        result = await asyncio.wait_for(session.call_tool(name, arguments), timeout=timeout)
        return "\n".join(b.text for b in result.content if hasattr(b, "text"))
    except Exception as e:
        return f"Error: {e}"
