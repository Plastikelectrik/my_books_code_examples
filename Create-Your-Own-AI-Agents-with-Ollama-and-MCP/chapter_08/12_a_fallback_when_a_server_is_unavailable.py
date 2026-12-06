async def connect_servers_safely(server_scripts):
    sessions = []
    for script in server_scripts:
        try:
            session = await get_mcp_tools_and_session(script)
            sessions.append(session)
        except Exception as e:
            print(f"Warning: could not connect to {script}: {e}")
    return sessions
