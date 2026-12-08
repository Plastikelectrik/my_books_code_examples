# Book: Claude Code for DevOps — Example 64
import asyncio
from typing import Any

from claude_agent_sdk import (
    ClaudeAgentOptions, ResultMessage,
    create_sdk_mcp_server, query, tool)

ONCALL = {"payments": "ana.r", "rates": "li.wei"}


@tool("who_is_oncall", "Current on-call engineer "
      "for a team", {"team": str})
async def who_is_oncall(args: dict[str, Any]):
    name = ONCALL.get(args["team"], "unknown")
    return {"content": [
        {"type": "text", "text": name}]}


server = create_sdk_mcp_server(
    name="ops", version="1.0.0",
    tools=[who_is_oncall])


async def main() -> None:
    options = ClaudeAgentOptions(
        mcp_servers={"ops": server},
        allowed_tools=["mcp__ops__who_is_oncall"],
        permission_mode="dontAsk",
        max_turns=5,
    )
    async for msg in query(
            prompt="Who is on call for rates?",
            options=options):
        if isinstance(msg, ResultMessage):
            print(msg.result)


asyncio.run(main())
