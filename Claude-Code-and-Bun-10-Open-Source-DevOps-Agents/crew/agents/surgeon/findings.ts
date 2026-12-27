import { run } from "../../kit/run";
import {
  type Stage,
  contractOf,
  readDockerfile,
} from "./dockerfile";

export interface Finding {
  rule: string;
  line: number;
  message: string;
  /** 3 is serious, 1 is a detail */
  weight: number;
}

const WEIGHT: Record<string, number> = {
  error: 3,
  warning: 2,
};

export async function hadolint(
  text: string,
): Promise<Finding[]> {
  const command = [
    "hadolint",
    "--format",
    "json",
    "--no-fail",
    "-",
  ];
  const { code, out, err } = await run(command, {
    input: text,
  });
  if (code !== 0)
    throw new Error(`hadolint: ${err || out}`);
  const list = JSON.parse(out) as {
    code: string;
    line: number;
    message: string;
    level: string;
  }[];
  return list.map((f) => ({
    rule: f.code,
    line: f.line,
    message: f.message,
    weight: WEIGHT[f.level] ?? 1,
  }));
}

const HEAVY =
  /^(node|python|ruby|golang|openjdk|gradle|maven)(:|$)/;
const SLIM = /(slim|alpine|distroless)/;
const COPIES_ALL = /^(--\S+ )*\.\/? /;
const INSTALLS =
  /\b(npm (ci|i|install)|bun install|pip install|yarn|pnpm i)/;

export function ours(stages: Stage[]): Finding[] {
  const found: Finding[] = [];
  const add = (
    rule: string,
    line: number,
    message: string,
    weight = 2,
  ) => found.push({ rule, line, message, weight });
  const last = stages.at(-1);
  if (!last) return found;

  for (const { instructions } of stages) {
    const copy = instructions.find(
      (i) => i.name === "COPY" && COPIES_ALL.test(i.args),
    );
    const install = instructions.find(
      (i) => i.name === "RUN" && INSTALLS.test(i.args),
    );
    if (copy && install && copy.line < install.line) {
      const text =
        "any change in the code installs everything again";
      add("CACHE", copy.line, text);
    }
    for (const { name, args, line } of instructions) {
      if (
        name === "RUN" &&
        /(curl|wget)[^|]*\|\s*(ba)?sh/.test(args)
      ) {
        add(
          "PIPE",
          line,
          "executes a script from the network",
          3,
        );
      }
      const holds =
        /(password|secret|token|api_?key)\w*[= ]\S/i;
      if (
        (name === "ENV" || name === "ARG") &&
        holds.test(args)
      ) {
        add(
          "SECRET",
          line,
          "a secret remains inside the image",
          3,
        );
      }
    }
  }
  const first = last.instructions[0]?.line ?? 1;
  if (HEAVY.test(last.image) && !SLIM.test(last.image)) {
    add(
      "SIZE",
      first,
      `${last.image} brings tools for building`,
    );
  }
  const { user } = contractOf(stages);
  if (user === "root" || user === "0") {
    add("ROOT", first, "the program runs as root", 3);
  }
  return found;
}

export const score = (findings: Finding[]) =>
  findings.reduce((sum, f) => sum + f.weight, 0);

export async function examine(
  text: string,
): Promise<Finding[]> {
  return [
    ...(await hadolint(text)),
    ...ours(readDockerfile(text)),
  ];
}
