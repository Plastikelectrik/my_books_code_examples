class FakeSession:
    async def list_tools(self):
        class FakeTool:
            name = "add_note"
            description = "Save a note"
            inputSchema = {"type": "object", "properties": {"title": {"type": "string"}}}
        class Result:
            tools = [FakeTool()]
        return Result()

    async def call_tool(self, name, args):
        class Block:
            text = f"Fake result for {name}"
        class Result:
            content = [Block()]
        return Result()
