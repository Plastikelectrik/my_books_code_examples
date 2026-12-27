cd messy
ln -sfn ../node_modules node_modules
echo node_modules > .gitignore
echo '{ "compilerOptions": { "strict": true,
  "target": "esnext", "module": "preserve",
  "types": ["bun"], "noEmit": true } }' > tsconfig.json

echo "== types"
bun check 2>&1 | grep -oE "TS[0-9]+: .*" | cut -c1-60
echo "== lint"
bun lint --type-aware 2>&1 |
  grep -oE "(no-[a-z-]+|typescript/[a-z-]+)" | sort -u
echo "== format"
bun fmt --check 2>&1 | head -1
