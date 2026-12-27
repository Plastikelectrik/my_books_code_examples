cd pulseboard && dir=$(mktemp -d)
cat > /tmp/fill.ts <<'END'
const src = `${process.cwd()}/src/db`;
const { openDatabase } = await import(`${src}/open.ts`);
const { createStore } = await import(`${src}/store.ts`);
const [file, amount] = Bun.argv.slice(2);
const db = openDatabase(file!);
const store = createStore(db);
const m = store.addMonitor({
  name: "A", url: "https://a.example/", intervalSec: 60,
});
const r = {
  ok: true, statusCode: 200, latencyMs: 9, reason: null,
};
for (let i = 0; i < Number(amount); i++) {
  store.recordCheck(m, Date.now() - i * 60_000, r);
}
db.run(`VACUUM INTO '${file}.copy'`);
END
bun /tmp/fill.ts $dir/good.sqlite 500
bun /tmp/fill.ts $dir/empty.sqlite 0
bun tools/check-backup.ts $dir/good.sqlite.copy
bun tools/check-backup.ts $dir/empty.sqlite.copy 2>&1 || true
