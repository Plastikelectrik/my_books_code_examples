/** Usage: bun tools/secrets.ts FILE... */
const PATTERNS: [string, RegExp][] = [
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["AWS key", /\bAKIA[0-9A-Z]{16}\b/],
  ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{36,}\b/],
  ["Anthropic key", /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ["Stripe key", /\b[sr]k_live_[A-Za-z0-9]{20,}/],
  [
    "URL with password",
    /\b\w+:\/\/[^\s:/@]+:[^\s@]{6,}@/,
  ],
];

let found = 0;
for (const path of Bun.argv.slice(2)) {
  const file = Bun.file(path);
  if (!(await file.exists())) continue; // deleted
  const lines = (await file.text()).split("\n");
  for (const [i, line] of lines.entries()) {
    for (const [name, pattern] of PATTERNS) {
      if (!pattern.test(line)) continue;
      // Never print the secret itself
      console.error(`${path}:${i + 1}: possible ${name}`);
      found++;
    }
  }
}
if (found > 0) process.exit(1);
console.log("No secrets found");
