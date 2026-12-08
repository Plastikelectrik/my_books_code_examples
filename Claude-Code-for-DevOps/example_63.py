# Book: Claude Code for DevOps — Example 63
import asyncio

from claude_agent_sdk import (
    AssistantMessage, ClaudeAgentOptions,
    ResultMessage, TextBlock, query)


async def main() -> None:
    options = ClaudeAgentOptions(
        cwd="/srv/repos/lumen-platform",
        allowed_tools=[
            "Read", "Glob", "Grep",
            "Bash(kubectl get *)",
            "Bash(kubectl describe *)"],
        permission_mode="dontAsk",
        max_turns=20,
        model="sonnet",
        system_prompt=(
            "You are a read-only SRE assistant. "
            "Never change cluster state."),
    )
    prompt = ("Why are rates-worker pods restarting "
              "in namespace rates? Be brief.")
    async for msg in query(prompt=prompt,
                           options=options):
        if isinstance(msg, AssistantMessage):
            for block in msg.content:
                if isinstance(block, TextBlock):
                    print(block.text)
        elif isinstance(msg, ResultMessage):
            print("done:", msg.subtype)


asyncio.run(main())
