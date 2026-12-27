const PATTERNS: [string, RegExp][] = [
  [
    "private key",
    /-----BEGIN [A-Z ]*KEY-----[\s\S]*?-----END[^-]*-----/g,
  ],
  [
    "token",
    /\b(?:gh[pousr]_|github_pat_|glpat-|xox[bp]-)[\w-]{16,}/g,
  ],
  ["token", /\bsk-[\w-]{20,}/g],
  ["cloud key", /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g],
  ["jwt", /\beyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]+/g],
  // user:password@host, in an address
  ["password", /(?<=:\/\/[^\s:/@]*:)[^\s@/]+(?=@)/g],
];
// PASSWORD=..., "token": "...", api-key: ...
const NAMES = "password|passwd|secret|token|api[_-]?key";
PATTERNS.push([
  "value",
  new RegExp(
    `(?<=(?:${NAMES})["']?\\s*[:=]\\s*["']?)[^\\s"',;]{6,}`,
    "gi",
  ),
]);

export function redact(
  text: string,
  known: string[] = [],
): { text: string; count: number } {
  let count = 0;
  let clean = text;
  for (const secret of known.filter(
    (s) => s.length >= 6,
  )) {
    clean = clean.replaceAll(secret, () => {
      count++;
      return "[removed]";
    });
  }
  for (const [name, pattern] of PATTERNS) {
    clean = clean.replace(pattern, (match) => {
      if (match.startsWith("[removed")) return match;
      count++;
      return `[removed ${name}]`;
    });
  }
  return { text: clean, count };
}
