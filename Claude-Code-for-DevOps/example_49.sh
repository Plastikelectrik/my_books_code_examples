# Book: Claude Code for DevOps — Example 49
# A hosted server that authenticates with OAuth
claude mcp add --transport http sentry \
  https://mcp.sentry.dev/mcp

# A server that takes a bearer token
claude mcp add --transport http grafana \
  https://grafana.internal.lumen.io/mcp \
  --header "Authorization: Bearer $GRAFANA_TOKEN"
