cd crew && bun tools/break-things.ts
wc -l samples/ci/*.log | head -n 3
cat > /tmp/clues.ts <<'END'
import { clues, readLog } from "/PWD/agents/detective/log";
const log = await Bun.file("samples/ci/test.log").text();
const step = readLog(log).find((s) => s.failed)!;
console.log(`\n[${step.name}]`);
console.log(clues(step).join("\n---\n"));
END
sed -i "s#/PWD#$PWD#" /tmp/clues.ts && bun /tmp/clues.ts
