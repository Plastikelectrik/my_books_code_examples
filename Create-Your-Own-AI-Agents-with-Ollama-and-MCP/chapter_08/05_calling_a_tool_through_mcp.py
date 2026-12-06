async def call_mcp_tool(session, name, arguments):
    result = await session.call_tool(name, arguments)
    # result.content is a list of content blocks; extract text
    return "\n".join(block.text for block in result.content if hasattr(block, "text"))
