echo "bun run:"
bun wrong.ts
echo "bun compile:"
bun compile ./wrong.ts 2>&1 | grep error |
  cut -c1-60
