import type { TraceEvent } from "./trace";

const at = (sorted: number[], p: number) =>
  sorted[
    Math.min(
      sorted.length - 1,
      Math.floor(sorted.length * p),
    )
  ] ?? 0;

export interface Health {
  runs: number;
  status: Record<string, number>;
  /** Median, and the value that 95% do not exceed */
  turns: { typical: number; high: number };
  tokens: { typical: number; high: number };
  /** Tools with their proportion of errors, worst first */
  tools: {
    name: string;
    calls: number;
    errors: number;
  }[];
}

export function health(runs: TraceEvent[][]): Health {
  const status: Record<string, number> = {};
  const turns: number[] = [];
  const tokens: number[] = [];
  const tools = new Map<
    string,
    { calls: number; errors: number }
  >();

  for (const events of runs) {
    const end = events.at(-1);
    const how =
      end?.type === "end" ? end.status : "interrupted";
    status[how] = (status[how] ?? 0) + 1;
    let sum = 0;
    let count = 0;
    for (const e of events) {
      if (e.type === "model") {
        count++;
        const { input, output, cacheRead, cacheWrite } =
          e.usage;
        sum += input + output + cacheRead + cacheWrite;
      }
      if (e.type === "tool") {
        const tool = tools.get(e.name) ?? {
          calls: 0,
          errors: 0,
        };
        tool.calls++;
        if (!e.ok) tool.errors++;
        tools.set(e.name, tool);
      }
    }
    turns.push(count);
    tokens.push(sum);
  }
  const range = (list: number[]) => {
    const sorted = list.sort((a, b) => a - b);
    return {
      typical: at(sorted, 0.5),
      high: at(sorted, 0.95),
    };
  };
  return {
    runs: runs.length,
    status,
    turns: range(turns),
    tokens: range(tokens),
    tools: [...tools]
      .map(([name, t]) => ({ name, ...t }))
      .sort(
        (a, b) => b.errors / b.calls - a.errors / a.calls,
      ),
  };
}
