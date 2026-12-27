import { type CaseResult } from "./suite";
import { percent, wilson } from "./stats";

const passes = (r: CaseResult) =>
  r.grades.filter((g) => g.pass).length;
const isRight = (r: CaseResult) =>
  passes(r) * 2 > r.grades.length;

export function report(
  name: string,
  results: CaseResult[],
): string {
  const line = (title: string, group: CaseResult[]) => {
    const right = group.filter(isRight).length;
    const { low, high } = wilson(right, group.length);
    const range = `${percent(low)}-${percent(high)}`;
    const count = `${right}/${group.length}`;
    return `${title.padEnd(12)} ${count.padEnd(6)} ${range}`;
  };
  const tags = [
    ...new Set(results.flatMap((r) => r.tags)),
  ].sort();
  const unstable = results.filter(
    (r) => passes(r) > 0 && passes(r) < r.grades.length,
  );
  const never = results.filter((r) => passes(r) === 0);
  const broken = results.reduce(
    (sum, r) => sum + r.broken,
    0,
  );
  return [
    `# ${name}`,
    line("all", results),
    ...tags.map((tag) =>
      line(
        `  ${tag}`,
        results.filter((r) => r.tags.includes(tag)),
      ),
    ),
    ...never.map(
      (r) => `never     ${r.id}: ${r.grades[0]?.why}`,
    ),
    ...unstable.map(
      (r) =>
        `sometimes ${r.id}: ${passes(r)}/${r.grades.length}`,
    ),
    ...(broken > 0
      ? [`BROKEN    ${broken} attempts`]
      : []),
  ].join("\n");
}
