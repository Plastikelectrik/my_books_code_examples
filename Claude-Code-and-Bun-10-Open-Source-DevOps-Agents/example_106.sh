cd crew && cat > /tmp/self.ts <<'END'
import { examine, score } from "/PWD/agents/surgeon/findings";
const text = await Bun.file(process.argv[2]).text();
const found = await examine(text);
for (const f of found) console.log(f.line, f.rule, f.message);
console.log("score:", score(found));
END
sed -i "s#/PWD#$PWD#" /tmp/self.ts
bun /tmp/self.ts Dockerfile
