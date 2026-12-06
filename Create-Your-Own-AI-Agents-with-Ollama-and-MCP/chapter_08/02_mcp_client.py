# mcp_client.py
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

async def get_mcp_tools_and_session(server_script):
    params = StdioServerParameters(command="python3", args=[server_script])
    stdio_transport = stdio_client(params)
    read, write = await stdio_transport.__aenter__()
    session = ClientSession(read, write)
    await session.__aenter__()
    await session.initialize()
    return session
