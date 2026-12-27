cd crew && server=$PWD/agents/investigator/server.ts
folder=$PWD/samples/incident
export CLAUDE_CONFIG_DIR=$(mktemp -d) # an empty configuration
cd $(mktemp -d)
claude mcp add incident -- bun "$server" "$folder" \
  2027-01-12 /tmp/evidence.jsonl > /dev/null
claude mcp list | grep incident | sed -E 's#/[^ ]*/##g'
