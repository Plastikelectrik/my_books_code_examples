# Pulseboard

The example project of _Ship with Claude Code and Bun_. This is its final
state, after Chapter 22.

```bash
bun install
export ADMIN_TOKEN=$(openssl rand -hex 24)
bun dev                  # http://localhost:3000
bun run verify           # lint, types, and tests
```

Add a site (same `ADMIN_TOKEN`):

```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d '{"name":"Example","url":"https://example.com"}' \
  http://localhost:3000/api/monitors
```

To watch services on your own computer during development, start it with
`ALLOW_PRIVATE=yes`. Before you trust this folder in Claude Code, read
`.claude/settings.json` and `.claude/hooks/`: they run programs.
