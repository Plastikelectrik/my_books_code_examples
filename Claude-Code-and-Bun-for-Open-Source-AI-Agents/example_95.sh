server=$PWD/caretaker/src/mcp/main.ts
# An empty configuration, so as not to touch yours
export CLAUDE_CONFIG_DIR=$(mktemp -d)
cd $(mktemp -d)
claude mcp add caretaker -- bun "$server" > /dev/null
claude mcp list | grep caretaker | sed -E 's#/.*/caretaker/##'
