copy=$(mktemp -d) && cp -r pulseboard/{src,test,tools} $copy
cp pulseboard/{package.json,CLAUDE.md} $copy && cd $copy
echo "== today"
bun tools/check-instructions.ts
echo "== a year later"
sed -i 's/"verify"/"check-all"/' package.json
mv src/db/store.ts src/db/queries.ts
bun tools/check-instructions.ts || true
