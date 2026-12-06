_tool_cache = {}

async def list_tools_cached(session, server_key):
    if server_key not in _tool_cache:
        result = await session.list_tools()
        _tool_cache[server_key] = result.tools
    return _tool_cache[server_key]
