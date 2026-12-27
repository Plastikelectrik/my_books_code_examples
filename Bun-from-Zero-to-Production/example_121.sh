bun fmt --check messy.ts || echo "exit code: $?"
bun fmt messy.ts > /dev/null
cat messy.ts
