import { commandLine } from "../kit/claude";
import { run } from "../kit/run";

export interface Finding {
  ok: boolean;
  name: string;
  detail: string;
}

/** Program, how to ask for its version, and the oldest valid */
const NEEDED: [string, string[], string][] = [
  ["bun", ["--version"], "1.5.0"],
  ["git", ["--version"], "2.30.0"],
  ["claude", ["--version"], "2.1.0"],
];

async function version([
  name,
  args,
  least,
]: (typeof NEEDED)[number]) {
  const { code, out } = await run([name, ...args]).catch(
    () => ({
      code: null,
      out: "",
    }),
  );
  const found = out.match(/\d+\.\d+\.\d+/)?.[0];
  if (code !== 0 || !found) {
    return {
      ok: false,
      name,
      detail: "it is not installed",
    };
  }
  const ok = Bun.semver.order(found, least) >= 0;
  return {
    ok,
    name,
    detail: ok ? found : `${found}, needs ${least}`,
  };
}

/** Every option that we use must appear in its help */
export async function options(
  help: string,
): Promise<Finding> {
  const used = commandLine(
    {
      role: "",
      task: "",
      shape: { type: "boolean" },
      tools: ["Read"],
      mcp: { config: {}, tools: [] },
    },
    { model: "x" },
  ).filter((word) => word.startsWith("--"));
  // It exists, although the help does not mention it
  const HIDDEN = ["--max-turns"];
  const missing = used.filter(
    (o) =>
      !HIDDEN.includes(o) &&
      !new RegExp(`${o}\\b`).test(help),
  );
  return {
    ok: missing.length === 0,
    name: "options of claude",
    detail: missing.length
      ? `it no longer knows ${missing.join(", ")}`
      : `${used.length} checked`,
  };
}

export async function preflight(): Promise<Finding[]> {
  const found = await Promise.all(NEEDED.map(version));
  const { out } = await run(["claude", "--help"]).catch(
    () => ({
      out: "",
    }),
  );
  found.push(await options(out));
  const key = process.env.ANTHROPIC_API_KEY
    ? "present"
    : "not set";
  found.push({ ok: true, name: "API key", detail: key });
  return found;
}

if (import.meta.main) {
  const found = await preflight();
  for (const { ok, name, detail } of found) {
    console.log(
      `${ok ? "ok  " : "FAIL"} ${name}: ${detail}`,
    );
  }
  process.exit(found.every((f) => f.ok) ? 0 : 1);
}
