import asyncio

async def debug_connection(server_script):
    print("1. Launching server subprocess...")
    session = await get_mcp_tools_and_session(server_script)
    print("2. Session established. Listing tools...")
    tools = await list_tools(session)
    print(f"3. Found {len(tools)} tools: {[t.name for t in tools]}")
    if tools:
        print(f"4. Testing first tool: {tools[0].name}")
        result = await call_mcp_tool(session, tools[0].name, {})
        print(f"5. Result: {result}")

asyncio.run(debug_connection("~/mcp-server/server.py"))
