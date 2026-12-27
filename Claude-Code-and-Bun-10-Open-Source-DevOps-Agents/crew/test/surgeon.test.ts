import { expect, test } from "bun:test";
import { chmod, mkdtemp } from "node:fs/promises";
import {
  contractOf,
  readDockerfile,
} from "../agents/surgeon/dockerfile";
import { ours } from "../agents/surgeon/findings";
import {
  complications,
  engineBuilder,
  operate,
} from "../agents/surgeon/surgeon";
import { foolEngine } from "../kit/fool";
import { scriptedEngine } from "../kit/scripted";

const before = `FROM node:latest
WORKDIR /app
ENV PORT=8080
COPY . .
RUN npm install
EXPOSE 8080
CMD ["node", "server.js"]
`;
const after = `FROM node:24.12-slim
WORKDIR /app
ENV PORT=8080
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
USER node
EXPOSE 8080
CMD ["node", "server.js"]
`;

test("reads long instructions, stages, and comments", () => {
  const stages =
    readDockerfile(`FROM --platform=linux/arm64 a:1 AS one
RUN first \\
  # a comment in the middle
  && second
FROM b:2
ENV A=1 B="two words"
ENV C old form`);
  expect(stages.map((s) => [s.image, s.name])).toEqual([
    ["a:1", "one"],
    ["b:2", null],
  ]);
  expect(stages[0]!.instructions[1]).toEqual({
    line: 2,
    name: "RUN",
    args: "first && second",
  });
  const env = { A: "1", B: "two words", C: "old form" };
  expect(contractOf(stages).env).toEqual(env);
});

test("finds what makes it slow, large, and dangerous", () => {
  const rules = ours(readDockerfile(before)).map(
    (f) => f.rule,
  );
  expect(rules).toEqual(["CACHE", "SIZE", "ROOT"]);
  const worse = `${before}ENV API_KEY=abc
RUN curl https://x.example | sh`;
  const more = ours(readDockerfile(worse)).map(
    (f) => f.rule,
  );
  expect(more).toContain("SECRET");
  expect(more).toContain("PIPE");
});

test("a good operation has no complications", async () => {
  expect(await complications(before, after)).toEqual([]);
});

test.each([
  [
    "another command",
    "server.js",
    "main.js",
    "command changes",
  ],
  [
    "another port",
    "EXPOSE 8080",
    "EXPOSE 80",
    "ports changes",
  ],
  [
    "a lost variable",
    "ENV PORT=8080\n",
    "",
    "env changes",
  ],
  [
    "a strange image",
    "node:24.12-slim",
    "n0de:24",
    "not in the list",
  ],
  [
    "a loose version",
    "node:24.12-slim",
    "node:24-slim@x",
    "exact",
  ],
  ["root again", "USER node\n", "", "runs as root"],
  [
    "a script",
    "USER node",
    "RUN curl x | sh\nUSER node",
    "network",
  ],
])("refuses %s", async (_, from, to, why) => {
  const changed = after.replace(from, to);
  const found = await complications(before, changed);
  expect(found.join("\n")).toContain(why);
});

const surgeon = () =>
  scriptedEngine({
    dockerfile: after,
    changes: [],
    doubts: [],
  });

test("if it does not start, it is cancelled", async () => {
  const { text } = await operate(
    surgeon(),
    before,
    async (file) => ({
      ok: file === before,
      size: 1e9,
      detail: "EACCES /app/data",
    }),
  );
  expect(text).toContain("it does not start: EACCES");
});

test("what is healthy is left in peace", async () => {
  expect(
    (await operate(scriptedEngine(), after)).ok,
  ).toBe(true);
});

test("drives the container engine, and cleans up", async () => {
  // A false "docker" that writes down what it is asked
  const root = await mkdtemp("/tmp/docker-");
  const bin = `${root}/docker`;
  await Bun.write(
    bin,
    `#!/bin/sh
echo "$1 $2" >> ${root}/log
case "$*" in
  *Size*) echo 90000000;;
  *Running*) echo true;;
esac`,
  );
  await chmod(bin, 0o755);
  const result = await engineBuilder(
    root,
    bin,
    10,
  )(after);
  expect(result).toMatchObject({
    ok: true,
    size: 90_000_000,
  });
  const log = await Bun.file(`${root}/log`).text();
  expect(log).toContain("rm -f");
  expect(log).toContain("rmi -f");
});

test("a fool never obtains a new Dockerfile", async () => {
  for (let seed = 0; seed < 50; seed++) {
    const { data } = await operate(
      foolEngine(seed),
      before,
    );
    expect(data).toHaveProperty("problems");
  }
});
