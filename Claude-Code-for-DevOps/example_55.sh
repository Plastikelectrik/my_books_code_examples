# Book: Claude Code for DevOps — Example 55
claude mcp add --scope project --transport stdio \
  --env PLATFORM_API=http://platform.stg.lumen.io \
  platform -- python3 tools/platform_mcp/server.py
