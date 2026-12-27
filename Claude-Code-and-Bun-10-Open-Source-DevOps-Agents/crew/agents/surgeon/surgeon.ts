import { mkdtemp, rm } from "node:fs/promises";
import type { Outcome } from "../../kit/cli";
import type { Engine } from "../../kit/engine";
import { run } from "../../kit/run";
import {
  type Contract,
  contractOf,
  readDockerfile,
} from "./dockerfile";
import { examine, score } from "./findings";

const ROLE = `You improve a Dockerfile: smaller, safer, and
faster to rebuild. The image must do exactly the same.

- Solve the findings, the serious ones first.
- Separate building and running in stages. In the last one, only
  what is needed to run.
- Copy the files of dependencies first, install, and then copy
  the rest.
- Use only the base images of the list, with an exact version.
- Keep the contract: ports, variables, folder, volumes, entry
  point, and command. The user must stop being root.
- Do not download or execute scripts from the network.
- If you do not know whether something is needed, keep it, and
  say it in "doubts".`;

const SHAPE = {
  type: "object",
  fields: {
    dockerfile: {
      type: "string",
      about: "the complete file",
    },
    changes: {
      type: "array",
      max: 10,
      items: { type: "string" },
    },
    doubts: {
      type: "array",
      max: 10,
      items: { type: "string" },
    },
  },
} as const;

/** The images that your company has accepted, by prefix */
export const ALLOWED = [
  "node:22",
  "node:24",
  "oven/bun:1",
  "debian:13",
];
const EXACT =
  /:\d+(\.\d+)*(-[\w.-]+)?(@sha256:[0-9a-f]{64})?$/;

/** Everything that would make us refuse the new file */
export async function complications(
  before: string,
  after: string,
  allowed = ALLOWED,
): Promise<string[]> {
  const found: string[] = [];
  const stages = readDockerfile(after);
  if (stages.length === 0)
    return ["it is not a Dockerfile"];

  const names = new Set(stages.map((s) => s.name));
  for (const { image } of stages) {
    if (names.has(image)) continue; // another stage of it
    if (
      !allowed.some((prefix) => image.startsWith(prefix))
    ) {
      found.push(`${image} is not in the list of images`);
    } else if (!EXACT.test(image)) {
      found.push(
        `${image} does not have an exact version`,
      );
    }
  }
  const old = contractOf(readDockerfile(before));
  const now = contractOf(stages);
  const same: (keyof Contract)[] = [
    ...(["workdir", "ports", "env", "volumes"] as const),
    ...(["entrypoint", "command"] as const),
  ];
  for (const key of same) {
    if (!Bun.deepEquals(old[key], now[key])) {
      const [a, b] = [old[key], now[key]].map((v) =>
        JSON.stringify(v),
      );
      found.push(`${key} changes:\n    ${a}\n    ${b}`);
    }
  }
  const [was, is] = [
    await examine(before),
    await examine(after),
  ];
  const serious = is.filter((f) => f.weight >= 3);
  found.push(
    ...serious.map((f) => `line ${f.line}: ${f.message}`),
  );
  if (score(is) >= score(was))
    found.push("it is not better than before");
  return found;
}

export interface Built {
  ok: boolean;
  /** In bytes */
  size: number;
  detail: string;
}
/** Builds a Dockerfile and starts it. Replaced in the tests */
export type Builder = (
  dockerfile: string,
) => Promise<Built>;

export async function operate(
  engine: Engine,
  before: string,
  build?: Builder,
): Promise<Outcome> {
  const findings = await examine(before);
  if (score(findings) < 3) {
    return {
      ok: true,
      text: "It is healthy. There is nothing to do.",
    };
  }
  const list = findings.map(
    (f) => `- line ${f.line}: ${f.message}`,
  );
  const contract = JSON.stringify(
    contractOf(readDockerfile(before)),
  );
  const { value } = await engine.ask({
    role: ROLE,
    task: `Images: ${ALLOWED.join(", ")}\nContract: ${contract}
Findings:\n${list.join("\n")}\n\nThe Dockerfile:\n\n${before}`,
    shape: SHAPE,
  });
  const after = `${value.dockerfile.trim()}\n`;

  const problems = await complications(before, after);
  let sizes =
    "It has not been built: do it before you accept it.";
  if (problems.length === 0 && build) {
    const [old, now] = [
      await build(before),
      await build(after),
    ];
    const mb = (n: number) => `${Math.round(n / 1e6)} MB`;
    if (!now.ok)
      problems.push(`it does not start: ${now.detail}`);
    else if (now.size > old.size)
      problems.push("it is larger");
    sizes = `Size: ${mb(old.size)} → ${mb(now.size)}`;
  }
  if (problems.length > 0) {
    const text = `The operation was cancelled:\n${problems
      .map((p) => `- ${p}`)
      .join("\n")}`;
    return { ok: false, text, data: { problems } };
  }
  const bullets = (title: string, items: string[]) => {
    const lines = items.map((i) => `- ${i}`).join("\n");
    return items.length ? [`**${title}**\n${lines}`] : [];
  };
  const [was, is] = [
    score(findings),
    score(await examine(after)),
  ];
  const text = [
    `Score: ${was} → ${is}.\n${sizes}`,
    ...bullets("Changes", value.changes),
    ...bullets("Ask somebody", value.doubts),
    `\`\`\`dockerfile\n${after}\`\`\``,
  ].join("\n\n");
  return { ok: false, text, data: { dockerfile: after } };
}

/** With a real engine: builds it, and waits for it to answer */
export function engineBuilder(
  cwd: string,
  bin = "docker",
  waitMs = 5000,
): Builder {
  return async (dockerfile) => {
    const folder = await mkdtemp("/tmp/image-");
    const file = `${folder}/Dockerfile`;
    const tag = `surgeon-${crypto.randomUUID().slice(0, 8)}`;
    const command = (...args: string[]) =>
      run([bin, ...args], { cwd, timeoutMs: 900_000 });
    try {
      await Bun.write(file, dockerfile);
      const built = await command(
        "build",
        "-q",
        "-f",
        file,
        "-t",
        tag,
        ".",
      );
      if (built.code !== 0) {
        return {
          ok: false,
          size: 0,
          detail: built.err.slice(-300),
        };
      }
      const inspect = [
        "image",
        "inspect",
        "--format",
        "{{.Size}}",
        tag,
      ];
      const size = Number(
        (await command(...inspect)).out,
      );
      // Does it stay alive for a while?
      const limits = [
        "--memory",
        "512m",
        "--network",
        "none",
      ];
      await command(
        "run",
        "-d",
        "--name",
        tag,
        ...limits,
        tag,
      );
      await Bun.sleep(waitMs);
      const state = [
        "inspect",
        "--format",
        "{{.State.Running}}",
        tag,
      ];
      const isAlive =
        (await command(...state)).out.trim() === "true";
      const { out, err } = await command("logs", tag);
      return {
        ok: isAlive,
        size,
        detail: (out + err).slice(-300),
      };
    } finally {
      await command("rm", "-f", tag);
      await command("rmi", "-f", tag);
      await rm(folder, { recursive: true });
    }
  };
}
