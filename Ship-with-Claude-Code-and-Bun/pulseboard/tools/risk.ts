/** Usage: bun tools/risk.ts [BASE], by default HEAD */
import { $ } from "bun";

const base = Bun.argv[2] ?? "HEAD";
const stat = await $`git diff --numstat ${base}`.text();

interface Zone {
  pattern: RegExp;
  weight: number;
  why: string;
}
const ZONES: Zone[] = [
  {
    pattern: /package\.json|bun\.lock/,
    weight: 5,
    why: "dependencies or scripts",
  },
  {
    pattern: /^\.claude\/|^\.mcp\.json|CLAUDE\.md/,
    weight: 5,
    why: "configuration of the agent",
  },
  {
    pattern: /\.sql$|migrations?\//,
    weight: 5,
    why: "structure of the data",
  },
  {
    pattern: /auth|token|http\.ts|password|session|guard/,
    weight: 4,
    why: "access and security",
  },
  {
    pattern: /\.github\/|Dockerfile/,
    weight: 4,
    why: "deploy",
  },
  { pattern: /\.test\.ts$/, weight: 2, why: "tests" },
];

const rows = stat
  .trim()
  .split("\n")
  .filter(Boolean)
  .map((line) => {
    const [added, removed, path] = line.split("\t");
    const zone = ZONES.find((z) => z.pattern.test(path!));
    const lines =
      (Number(added) || 0) + (Number(removed) || 0);
    return {
      first: (zone?.weight ?? 1) * Math.log2(lines + 1),
      file: path!,
      "+": added!,
      "-": removed!,
      why: zone?.why ?? "",
    };
  })
  .sort((a, b) => b.first - a.first);

for (const row of rows) {
  const size = `+${row["+"]} -${row["-"]}`;
  console.log(
    size.padEnd(9),
    row.file.padEnd(22),
    row.why,
  );
}
const total = rows.reduce(
  (sum, row) => sum + Number(row["+"]) + Number(row["-"]),
  0,
);
console.log(`${rows.length} files, ${total} lines`);
if (total > 400)
  console.log("Large: consider dividing it");
