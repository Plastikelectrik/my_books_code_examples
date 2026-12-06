class MCPSessionPool:
    def __init__(self, server_script, pool_size=3):
        self.server_script = server_script
        self.pool_size = pool_size
        self.available = asyncio.Queue()

    async def initialize(self):
        for _ in range(self.pool_size):
            session = await get_mcp_tools_and_session(self.server_script)
            await self.available.put(session)

    async def acquire(self):
        return await self.available.get()

    async def release(self, session):
        await self.available.put(session)
