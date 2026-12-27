import { mkdtemp, rm } from "node:fs/promises";
import { run } from "../../kit/run";

export interface Result {
  /** "store.test.ts > store > adds" */
  id: string;
  ok: boolean;
  message: string;
}
export interface Run {
  seed: number;
  /** In the order in which they were executed */
  results: Result[];
  /** How many times something was checked */
  assertions: number;
}
export type Runner = (seed: number) => Promise<Run>;

const plain = (text: string) =>
  text
    .replace(/&#10;/g, "\n")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");

export function readJUnit(
  xml: string,
  seed: number,
): Run {
  const results: Result[] = [];
  const cases =
    /<testcase ([^>]*?)(\/>|>([\s\S]*?)<\/testcase>)/g;
  for (const [, attributes, , body = ""] of xml.matchAll(
    cases,
  )) {
    const get = (name: string) =>
      plain(
        attributes!.match(
          new RegExp(` ?${name}="([^"]*)"`),
        )?.[1] ?? "",
      );
    if (body.includes("<skipped")) continue;
    const failure = body.match(
      /<(?:failure|error)[^>]*message="([^"]*)"/,
    );
    const id = [
      get("file"),
      get("classname"),
      get("name"),
    ];
    results.push({
      id: id.filter(Boolean).join(" > "),
      ok: !/<(failure|error)/.test(body),
      message: plain(failure?.[1] ?? "").trim(),
    });
  }
  const assertions = Number(
    xml.match(/assertions="(\d+)"/)?.[1] ?? 0,
  );
  return { seed, results, assertions };
}

/** Executes the real tests of a folder */
export function bunRunner(cwd: string): Runner {
  return async (seed) => {
    const folder = await mkdtemp("/tmp/junit-");
    const file = `${folder}/out.xml`;
    try {
      const { code, err } = await run(
        [
          ...[
            "bun",
            "test",
            "--randomize",
            `--seed=${seed}`,
          ],
          ...[
            "--reporter=junit",
            `--reporter-outfile=${file}`,
          ],
        ],
        { cwd, timeoutMs: 120_000 },
      );
      const report = Bun.file(file);
      if (!(await report.exists())) {
        throw new Error(
          `The tests did not run (${code}): ${err}`,
        );
      }
      return readJUnit(await report.text(), seed);
    } finally {
      await rm(folder, { recursive: true });
    }
  };
}
