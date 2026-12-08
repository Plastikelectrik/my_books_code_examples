# Book: Claude Code for DevOps — Example 50
claude mcp add --transport stdio \
  --env PROMETHEUS_URL=http://prom.stg:9090 \
  prometheus -- npx -y prometheus-mcp-server
