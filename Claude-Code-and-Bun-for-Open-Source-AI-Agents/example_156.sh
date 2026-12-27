cd caretaker
bun build src/mcp/main.ts --target=bun \
  --outfile=plugin/server.js > /dev/null
export CLAUDE_CONFIG_DIR=$(mktemp -d)
claude plugin validate ./plugin --strict | tail -n 1

# Does the packaged server work on its own?
cp -r plugin "$CLAUDE_CONFIG_DIR/copy"
cd "$CLAUDE_CONFIG_DIR"
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' \
  | bun copy/server.js | grep -o '"name":"[a-z_]*"'
