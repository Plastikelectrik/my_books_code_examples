cd pulseboard
sed -i "s/WHEN count(c.id) = 0 THEN 'unknown'/WHEN \
coalesce(max(c.ok), 0) = 0 THEN 'unknown'/" src/db/store.ts
sed -i 's/unknown: "No data yet"/unknown: "Checking"/' \
  src/page/render.ts
cat > /tmp/edit.py <<'END'
import re
path = "test/store.test.ts"
text = open(path).read()
old = '''  store.recordCheck(shop, NOW, bad);
  expect(store.statuses(NOW - DAY)[0]!.status).toBe("up");
'''
new = '''  const status = () =>
    store.statuses(NOW - DAY)[0]!.status;
  store.recordCheck(shop, NOW, bad);
  expect(status()).toBe("unknown"); // nothing good yet
  store.recordCheck(shop, NOW + 1, good);
  store.recordCheck(shop, NOW + 2, bad);
  expect(status()).toBe("up");
'''
assert text.count(old) == 1
open(path, "w").write(text.replace(old, new))
END
python3 /tmp/edit.py
cd .. && bun example_99.ts
cd pulseboard && bun run verify 2>&1 |
  grep -E "No (problems|type)|pass$|fail$" | sed 's/ \[.*//'
