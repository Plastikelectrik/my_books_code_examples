mkdir -p one two/@anthropic-ai/claude-agent-sdk
cp -rL node_modules/bun-types one/
cp -rL node_modules/@types one/
cp -r one/* two/
echo '{ "name": "@anthropic-ai/claude-agent-sdk",
  "license": "SEE LICENSE IN README.md" }' \
  > two/@anthropic-ai/claude-agent-sdk/package.json

echo "== one" && bun caretaker/tools/licenses.ts one
echo "== two" && bun caretaker/tools/licenses.ts two || true
