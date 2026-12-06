async def check_server_health(session, timeout=5):
    try:
        await asyncio.wait_for(session.list_tools(), timeout=timeout)
        return "healthy"
    except Exception as e:
        return f"unhealthy: {e}"
