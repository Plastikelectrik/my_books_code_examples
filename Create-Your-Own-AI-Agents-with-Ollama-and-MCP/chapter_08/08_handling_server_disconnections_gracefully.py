async def call_mcp_tool_safe(session, name, arguments, timeout=15):
    try:
        result = await asyncio.wait_for(
            session.call_tool(name, arguments), timeout=timeout
        )
        return "\n".join(b.text for b in result.content if hasattr(b, "text"))
    except asyncio.TimeoutError:
        return f"Error: tool {name} timed out after {timeout}s"
    except Exception as e:
        return f"Error: tool {name} failed: {e}"
