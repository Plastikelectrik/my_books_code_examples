cd pulseboard
bun tools/outline.ts "src/db/store.ts"
echo "complete: $(wc -c < src/db/store.ts) characters," \
  "outline: $(bun tools/outline.ts src/db/store.ts | wc -c)"
