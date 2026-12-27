export interface Step {
  name: string;
  lines: string[];
  failed: boolean;
}

const TIME = /^\d{4}-\d\d-\d\dT[\d:.]+Z /;

export function readLog(text: string): Step[] {
  const steps: Step[] = [
    { name: "start", lines: [], failed: false },
  ];
  for (const raw of Bun.stripANSI(text).split("\n")) {
    const line = raw.replace(TIME, "").trimEnd();
    const step = steps.at(-1)!;
    if (line.startsWith("##[group]")) {
      const name = line.slice(9);
      steps.push({ name, lines: [], failed: false });
    } else if (line.startsWith("##[error]")) {
      step.failed = true;
      step.lines.push(line.slice(9));
    } else if (line && line !== "##[endgroup]") {
      step.lines.push(line);
    }
  }
  return steps.filter((s) => s.lines.length > 0);
}

/** Words that often go beside a cause, and their weight */
const SIGNS: [RegExp, number][] = [
  [/\b(error|fail(ed|ure)?|fatal|panic|exception)\b/i, 3],
  [
    /\b(cannot|can't|unable|denied|refused|not found)\b/i,
    3,
  ],
  [
    /\b(expected|received|timed? ?out|ENO\w+|ECONN\w+)\b/i,
    2,
  ],
  [/exit(ed)? (with )?code|process completed/i, -2],
  [/\b(warn(ing)?|deprecated|0 (errors?|fail))\b/i, -3],
];

const weigh = (line: string) =>
  SIGNS.reduce(
    (sum, [sign, n]) => sum + (sign.test(line) ? n : 0),
    0,
  );

/**
 * The interesting parts of a step. The first signs count more
 * than the last ones: later errors are usually consequences.
 */
export function clues(
  step: Step,
  most = 4,
  around = 6,
): string[] {
  const { lines } = step;
  const best = lines
    .map((line, i) => ({ i, weight: weigh(line) }))
    .filter((c) => c.weight >= 3)
    .slice(0, most * 5)
    .sort((a, b) => b.weight - a.weight || a.i - b.i);
  const windows: [number, number][] = [];
  for (const { i } of best) {
    if (windows.length === most) break;
    if (windows.some(([from, to]) => i >= from && i < to))
      continue;
    windows.push([
      Math.max(0, i - around),
      i + around + 1,
    ]);
  }
  return windows
    .sort((a, b) => a[0] - b[0])
    .map(([from, to]) =>
      lines.slice(from, to).join("\n"),
    );
}
