import { beforeEach, expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import {
  type Suspect,
  alibi,
  investigate,
} from "../agents/investigator/investigator";
import {
  onset,
  timeline,
} from "../agents/investigator/onset";
import {
  type Piece,
  createWindow,
  protocol,
} from "../agents/investigator/server";
import { openFolder } from "../agents/investigator/sources";
import { foolEngine } from "../kit/fool";
import {
  DAY,
  makeIncident,
  writeIncident,
} from "../tools/incident";

const at = (time: string) =>
  Date.parse(`${DAY}T${time}:00Z`);
const points = (...values: number[]) =>
  values.map((value, i) => ({ at: i, value }));

test("puts the metrics in order", () => {
  const order = timeline(
    makeIncident().metrics,
    at("14:00"),
  );
  expect(order.map((o) => o.service)).toEqual([
    "cache",
    "database",
    "checkout",
    "web",
  ]);
});

test("a spike is not an incident, nor is noise", () => {
  const calm = [10, 11, 10, 9, 10, 11];
  expect(
    onset(points(...calm, 90, 10, 10, 10), 6),
  ).toBeNull();
  expect(
    onset(points(...calm, 11, 9, 11, 12), 6),
  ).toBeNull();
  expect(onset(points(...calm, 90, 95, 99), 6)?.at).toBe(
    6,
  );
  // Falling to zero is also going mad
  expect(onset(points(...calm, 0, 0, 0), 6)?.at).toBe(6);
});

test("without a normal, it does not judge", () => {
  expect(onset(points(1, 90, 90, 90), 1)).toBeNull();
});

const first = {
  service: "cache",
  metric: "x",
  at: at("14:03"),
  normal: 1,
  worst: 2,
};
const pieces: Piece[] = [
  {
    id: "Q1",
    source: "",
    text: "14:02 ttl from 3600 to 36",
  },
];
const suspect: Suspect = {
  what: "",
  when: "14:02",
  check: "",
  proof: [{ item: "Q1", quote: "TTL from  3600 to 36" }],
};

test("believes a suspect with a time and a proof", () => {
  expect(alibi(suspect, first, pieces, DAY)).toBeNull();
});

test.each([
  ["it came later", { when: "14:11" }, "after 14:03"],
  ["it has no time", { when: "early" }, "when"],
  ["it has no proof", { proof: [] }, "no proof"],
  [
    "nobody saw it",
    { proof: [{ item: "Q7", quote: "ttl from 3600" }] },
    "Q7 does not say",
  ],
])("sets it free: %s", (_, change, why) => {
  const text = alibi(
    { ...suspect, ...change },
    first,
    pieces,
    DAY,
  );
  expect(text).toContain(why);
});

let folder: string;
beforeEach(async () => {
  folder = await mkdtemp("/tmp/inv-");
  await writeIncident(folder);
});
async function talk() {
  const file = `${folder}/evidence.jsonl`;
  const sources = await openFolder(folder);
  const respond = protocol(
    createWindow({ sources, day: DAY, file }),
  );
  const call = async (
    name: string,
    args: Record<string, string>,
  ) => {
    const params = { name, arguments: args };
    const answer = await respond({
      id: 1,
      method: "tools/call",
      params,
    });
    return JSON.stringify(answer);
  };
  return { respond, call, file };
}

test("numbers what it shows, and writes it down", async () => {
  const { call, file } = await talk();
  const range = { from: "14:00", to: "14:30" };
  expect(await call("list_changes", range)).toContain(
    "[Q1]",
  );
  const logs = await call("search_logs", {
    ...range,
    text: "SLOTS",
  });
  expect(logs).toContain("[Q2]");
  const saved = (await Bun.file(file).text())
    .trim()
    .split("\n");
  expect(saved).toHaveLength(2);
});

test("errors teach, and are not evidence", async () => {
  const { call, file } = await talk();
  const range = { from: "14:00", to: "14:05" };
  const bad = { ...range, service: "db", metric: "x" };
  expect(await call("read_metric", bad)).toContain(
    "cache/hit_percent",
  );
  expect(await call("drop_table", range)).toContain(
    "Unknown tool",
  );
  expect(await Bun.file(file).exists()).toBe(false);
});

test("the questions run out", async () => {
  const { call } = await talk();
  const range = { from: "14:00", to: "14:01" };
  for (let i = 0; i < 25; i++)
    await call("list_changes", range);
  expect(await call("list_changes", range)).toContain(
    "Conclude",
  );
});

test("speaks the two generations of the protocol", async () => {
  const { respond } = await talk();
  const ask = (method: string, version?: string) => {
    const key = "io.modelcontextprotocol/protocolVersion";
    const params = version
      ? { _meta: { [key]: version } }
      : {};
    return respond({ id: 1, method, params });
  };
  expect(await ask("initialize")).toHaveProperty(
    "result.protocolVersion",
    "2025-11-25",
  );
  expect(
    await ask("tools/list", "2026-07-28"),
  ).toHaveProperty("result.resultType", "complete");
  expect(
    await ask("tools/list", "2099-01-01"),
  ).toHaveProperty("error.code", -32022);
});

test("a fool never proves anybody guilty", async () => {
  for (let seed = 0; seed < 100; seed++) {
    const { text } = await investigate(
      foolEngine(seed),
      folder,
      {
        day: DAY,
        calm: "14:00",
        to: "14:25",
      },
    );
    expect(text).toContain(
      "Nobody has been proved guilty",
    );
    expect(text).toContain("cache/hit_percent"); // still useful
  }
});
