import { expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import { diagnose } from "../agents/doctor/doctor";
import {
  type ContainerStatus,
  type Pod,
  openCluster,
} from "../agents/doctor/kube";
import {
  examine,
  group,
} from "../agents/doctor/symptoms";
import { foolEngine } from "../kit/fool";
import { scriptedEngine } from "../kit/scripted";
import { PODS, fakeKubectl } from "../tools/fake-kubectl";

const pod = (
  status: Partial<ContainerStatus> | null,
  phase = "Running",
  name = "web-7d9f8b6c5-x2x9k",
): Pod => ({
  metadata: { name },
  spec: { containers: [{ name: "web", image: "web:1" }] },
  status: {
    phase,
    ...(status && {
      containerStatuses: [
        {
          name: "web",
          ready: false,
          restartCount: 0,
          ...status,
        },
      ],
    }),
  },
});
const waiting = (reason: string) => ({
  state: { waiting: { reason } },
});
const running = { state: { running: { startedAt: "" } } };

test.each([
  ["CrashLoopBackOff", "crash", "previous"],
  ["ImagePullBackOff", "image", "none"],
  ["CreateContainerConfigError", "configuration", "none"],
])(
  "%s means %s, and to read %s logs",
  (reason, illness, logs) => {
    expect(examine([pod(waiting(reason))])).toMatchObject(
      [{ illness, logs }],
    );
  },
);

test("a lack of memory is not just any crash", () => {
  const [symptom] = examine(PODS);
  expect(symptom!.illness).toBe("memory");
});

test("what is well has no symptoms", () => {
  const well = pod({
    ...running,
    ready: true,
    restartCount: 3,
  });
  const finished = pod(
    {
      state: {
        terminated: { reason: "Completed", exitCode: 0 },
      },
    },
    "Succeeded",
  );
  expect(examine([well, finished])).toEqual([]);
});

test("nobody accepts it, or it does not answer", () => {
  const found = examine([
    pod(null, "Pending"),
    pod(running),
  ]);
  const illnesses = found.map((s) => s.illness);
  expect(illnesses).toEqual(["scheduling", "not ready"]);
});

test("ten replicas are one patient", () => {
  const letters = [..."bcdfghjklm"];
  const pods = letters.map((c) =>
    pod(
      waiting("CrashLoopBackOff"),
      "Running",
      `api-7d9f8b6c5-x2x9${c}`,
    ),
  );
  expect(group(examine(pods))).toHaveLength(1);
});

const cluster = async () => {
  const folder = await mkdtemp("/tmp/kube-");
  const bin = await fakeKubectl(folder);
  const where = { context: "staging", namespace: "shop" };
  return {
    folder,
    cluster: openCluster({ ...where, bin }),
  };
};

test("it never changes anything in the cluster", async () => {
  for (let seed = 0; seed < 30; seed++) {
    const { folder, cluster: c } = await cluster();
    await diagnose(foolEngine(seed), c);
    const calls = await Bun.file(
      `${folder}/calls.log`,
    ).text();
    for (const call of calls.trim().split("\n")) {
      expect(call).toStartWith(
        "--context=staging --namespace=shop",
      );
      expect(call).toMatch(/ (get (pods|events)|logs) /);
    }
  }
}, 30_000);

test("a strange name does not become an option", async () => {
  const { cluster: c } = await cluster();
  expect(() => c.logs("--all", "x")).toThrow(
    "Strange name",
  );
  const bad = { context: "x", namespace: "a --as=admin" };
  expect(() => openCluster(bad)).toThrow("Strange name");
});

test("asks once for each patient", async () => {
  const { folder, cluster: c } = await cluster();
  const answer = {
    cause: "x",
    action: "y",
    confidence: "low",
    proof: [{ item: "E1", quote: "shop/catalog:3.1" }],
  };
  const engine = scriptedEngine(answer, answer);
  await diagnose(engine, c);
  expect(engine.jobs).toHaveLength(2);
  expect(engine.jobs[0]!.task).toContain(
    "48211 products",
  );
  const calls = await Bun.file(
    `${folder}/calls.log`,
  ).text();
  expect(calls.match(/--previous/g)).toHaveLength(1);
});
