import { type Usage, textOf } from "../model/types";
import type { TraceEvent } from "./trace";

/** Prices in your currency for each million tokens */
export interface Price {
  input: number;
  output: number;
  cacheRead?: number;
  cacheWrite?: number;
}

export function cost(usage: Usage, price: Price): number {
  const { input, output } = price;
  const { cacheRead = input, cacheWrite = input } = price;
  return (
    (usage.input * input +
      usage.output * output +
      usage.cacheRead * cacheRead +
      usage.cacheWrite * cacheWrite) /
    1_000_000
  );
}

export async function readTrace(
  path: string,
): Promise<TraceEvent[]> {
  const text = await Bun.file(path).text();
  return Bun.JSONL.parse(text) as TraceEvent[];
}

const brief = (value: unknown, max = 40) => {
  const text =
    typeof value === "string"
      ? value
      : JSON.stringify(value);
  const line = text.replace(/\s+/g, " ").trim();
  return line.length > max
    ? `${line.slice(0, max - 1)}…`
    : line;
};
const seconds = (ms: number) =>
  `${(ms / 1000).toFixed(1)}s`;

export function view(
  events: TraceEvent[],
  price?: Price,
): string {
  let total = 0;
  const rows = events.map((e) => {
    const time = seconds(e.ms).padStart(6);
    switch (e.type) {
      case "start":
        return `${e.name} (${e.version})`;
      case "model": {
        const { usage } = e;
        if (price) total += cost(usage, price);
        const read =
          usage.input +
          usage.cacheRead +
          usage.cacheWrite;
        const said = brief(textOf(e.content));
        const size = `${read}→${usage.output}`;
        const isNew = e.keep === 0 && e.turn > 1;
        const note = isNew ? " NEW CONTEXT" : "";
        const turn = `#${e.turn}${note}`;
        return `${time} ${turn} ${size} ${said}`.trimEnd();
      }
      case "tool": {
        const mark = e.ok ? " " : "✗";
        const input = brief(e.input);
        const result = brief(e.result);
        const title = `${time}  ${mark} ${e.name} ${input}`;
        return `${title}\n         ${result}`;
      }
      case "error":
        return `${time}  ✗ ${e.where}: ${brief(e.message)}`;
      case "end":
        return `${e.status}: ${brief(e.text, 60)}`;
    }
  });
  if (price) rows.push(`cost: ${total.toFixed(4)}`);
  return rows.join("\n");
}

if (import.meta.main) {
  const [path] = Bun.argv.slice(2);
  if (!path)
    throw new Error("Use: bun src/trace/view.ts FILE");
  const prices = Bun.file("prices.json");
  const price = (await prices.exists())
    ? ((await prices.json()) as Price)
    : undefined;
  console.log(view(await readTrace(path), price));
}
