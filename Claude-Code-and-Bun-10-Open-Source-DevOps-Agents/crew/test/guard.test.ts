import { Database } from "bun:sqlite";
import { expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import {
  apply,
  guard,
  review,
} from "../agents/guard/guard";
import { readPlan } from "../agents/guard/plan";
import { judge } from "../agents/guard/policy";
import { foolEngine } from "../kit/fool";
import { openGate } from "../kit/gate";
import { must } from "../kit/run";
import { scriptedEngine } from "../kit/scripted";

const planOf = (
  address: string,
  actions: string[],
  before: unknown,
  after: unknown,
  more: object = {},
) =>
  JSON.stringify({
    format_version: "1.2",
    resource_changes: [
      {
        address,
        type: address.split(".")[0],
        mode: "managed",
        change: { actions, before, after, ...more },
      },
    ],
  });
const verdictOf = (json: string) =>
  judge(readPlan(json)).verdict;

test.each([
  [
    "aws_db_instance.main",
    ["delete", "create"],
    "forbidden",
  ],
  [
    "aws_db_instance.main",
    ["create", "delete"],
    "forbidden",
  ],
  ["google_storage_bucket.logs", ["delete"], "forbidden"],
  ["aws_instance.web", ["delete"], "ask"],
  ["aws_instance.web", ["update"], "free"],
  ["aws_db_instance.main", ["update"], "free"],
  ["aws_db_instance.main", ["no-op"], "free"],
])("%s with %p is %s", (address, actions, verdict) => {
  const json = planOf(
    address,
    actions,
    { a: 1 },
    { a: 2 },
  );
  expect(verdictOf(json)).toBe(verdict as never);
});

test("an open door needs a person", () => {
  const after = {
    ingress: [{ cidr_blocks: ["0.0.0.0/0"] }],
  };
  const json = planOf(
    "aws_security_group.x",
    ["update"],
    {},
    after,
  );
  expect(verdictOf(json)).toBe("ask");
});

test("so does a permission for everything", () => {
  const policy = JSON.stringify({
    Action: "*",
    Resource: "*",
  });
  const json = planOf(
    "aws_iam_policy.x",
    ["create"],
    null,
    { policy },
  );
  expect(verdictOf(json)).toBe("ask");
});

test("a sensitive value never appears", async () => {
  const json = planOf(
    "aws_instance.db_proxy",
    ["delete", "create"],
    { user: "app", password: "old-secret" },
    { user: "root", password: "new-secret" },
    {
      before_sensitive: { password: true },
      after_sensitive: { password: true },
      replace_paths: [["user"]],
    },
  );
  const engine = scriptedEngine({
    summary: "",
    resources: [],
  });
  const { text } = await guard(engine, json);
  const everything = text + JSON.stringify(engine.jobs);
  expect(everything).not.toMatch(/old-secret|new-secret/);
  expect(everything).toContain("user");
});

test("an unknown format stops everything", () => {
  const json = JSON.stringify({ format_version: "2.0" });
  expect(() => readPlan(json)).toThrow("Unknown format");
});

const danger = planOf(
  "aws_db_instance.main",
  ["delete"],
  {},
  null,
);

test("without a model, the verdict remains", async () => {
  const engine = scriptedEngine(
    new Error("The server is down"),
  );
  const { verdict, text } = await guard(engine, danger);
  expect(verdict).toBe("forbidden");
  expect(text).toContain("The server is down");
});

test("no fool can lower a verdict", async () => {
  for (let seed = 0; seed < 300; seed++) {
    const { text, ok } = await guard(
      foolEngine(seed),
      danger,
    );
    expect(ok).toBe(false);
    expect(text).toStartWith("## FORBIDDEN");
  }
});

/** A real project, already applied, with a pending plan */
async function project(change: string) {
  const cwd = await mkdtemp("/tmp/guard-");
  const tofu = (...args: string[]) =>
    must(["tofu", ...args], { cwd });
  const code = (v: string) =>
    `resource "terraform_data" "web" {\n  ${v}\n}\n`;
  await Bun.write(`${cwd}/main.tf`, code('input = "v1"'));
  await tofu("init");
  await tofu("apply", "-auto-approve");
  await Bun.write(`${cwd}/main.tf`, code(change));
  await tofu("plan", "-out", "p");
  const gate = openGate(
    new Database(":memory:", { strict: true }),
  );
  return { cwd, gate, tofu };
}

test("applies the plan that was approved, once", async () => {
  const replace =
    'input = "v1"\n  triggers_replace = "x"';
  const { cwd, gate, tofu } = await project(replace);
  const engine = scriptedEngine({
    summary: "",
    resources: [],
  });
  await review(engine, gate, cwd, "p");
  const { id } = gate.waiting()[0]!;
  await expect(apply(gate, cwd, id)).rejects.toThrow(
    "not approved",
  );
  gate.approve(id, "ada");
  expect(await apply(gate, cwd, id)).toContain(
    "Apply complete",
  );
  await expect(apply(gate, cwd, id)).rejects.toThrow(
    "is used",
  );
  expect(await tofu("plan")).toContain("No changes");
}, 60_000);

test("another file with the same name is refused", async () => {
  const { cwd, gate, tofu } =
    await project('input = "v2"');
  const { text } = await review(
    scriptedEngine(),
    gate,
    cwd,
    "p",
  );
  const id = text.match(/[0-9a-f]{12}$/)![0];
  await Bun.write(`${cwd}/main.tf`, "");
  await tofu("plan", "-out", "p"); // now it destroys everything
  await expect(apply(gate, cwd, id)).rejects.toThrow(
    "not the plan",
  );
}, 60_000);
