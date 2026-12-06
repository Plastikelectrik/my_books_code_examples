async def list_tools(session):
    result = await session.list_tools()
    return result.tools

# Each tool object has .name, .description, and .inputSchema —
# exactly the fields Ollama's tool-calling format expects (Chapter 5)
