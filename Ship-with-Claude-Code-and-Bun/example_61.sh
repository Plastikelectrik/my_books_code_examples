cd pulseboard
cp src/db/open.ts /tmp/open.backup.ts
sed -i '/foreign_keys/d' src/db/open.ts
bun test ./test/store.test.ts 2>&1 |
  grep -E "^\(fail\)|pass$|fail$" | sed -E 's/ \[.*//'
cp /tmp/open.backup.ts src/db/open.ts
