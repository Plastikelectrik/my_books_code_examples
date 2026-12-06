import asyncio

async def slow_tool(query):
    await asyncio.sleep(2)  # stand-in for a genuinely slow operation
    return f"Result for: {query}"

async def call_tool_async(name, args, tools):
    fn = tools[name]
    if asyncio.iscoroutinefunction(fn):
        return await fn(**args)
    return fn(**args)  # fall back to sync tools unchanged
