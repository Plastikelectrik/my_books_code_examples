import { resolve } from "node:path";
import { openGate } from "../kit/gate";
import { openDatabase } from "../kit/ledger";
import { openQueue } from "./queue";
import {
  type RunnerOptions,
  drain,
  runAgent,
} from "./runner";
import { startServer } from "./server";
import { fillIn, loadTable } from "./table";

const need = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`Set ${name}`);
  return value;
};
// The agents work in another folder: the path must be complete
const data = resolve(process.env.CREW_DATA ?? ".crew");
const table = await loadTable(
  process.env.CREW_TABLE ?? "crew.yaml",
);
const db = openDatabase(`${data}/crew.sqlite`);
const queue = openQueue(db, table.limits);
const gate = openGate(db);

/** What the agents may see. The secrets of this server, no */
const PASS =
  /^(PATH|HOME|ANTHROPIC_API_KEY|CLAUDE_\w+|CREW_\w+)$/;
const OURS = /^CREW_(SECRET|USERS|CHAT)$/;
const options: RunnerOptions = {
  agents: `${import.meta.dir}/../agents`,
  cwd: process.env.CREW_WORK ?? process.cwd(),
  env: {
    ...(Object.fromEntries(
      Object.entries(process.env).filter(
        ([name]) => PASS.test(name) && !OURS.test(name),
      ),
    ) as Record<string, string>),
    CREW_DATA: data,
  },
};

async function report(agent: string, text: string) {
  console.log(`--- ${agent}\n${text}`);
  const url = process.env.CREW_CHAT;
  if (!url) return;
  const body = JSON.stringify({
    text: `*${agent}*\n${text}`,
  });
  const headers = { "Content-Type": "application/json" };
  // If the chat is down, the work continues
  await fetch(url, {
    method: "POST",
    headers,
    body,
  }).catch(() => {});
}

let isWorking = false;
async function wake() {
  if (isWorking) return;
  isWorking = true;
  await drain(queue, options, report);
  isWorking = false;
}

/** The kinds of proposal, and who carries them out */
const OWNER: Record<string, string> = {
  plan: "guard",
  runbook: "operator",
};
async function approved(kind: string, id: string) {
  const agent = OWNER[kind] ?? "";
  const then = table.agents[agent]?.then;
  if (!then) return;
  const command = then.map((word) =>
    fillIn(word, { id }),
  );
  const { outcome, err } = await runAgent(
    command,
    options,
  );
  await report(agent, outcome?.text ?? err);
}

const server = startServer({
  table,
  queue,
  gate,
  secret: need("CREW_SECRET"),
  users: JSON.parse(need("CREW_USERS")),
  wake,
  approved,
  port: Number(process.env.PORT ?? 4000),
});
console.log(`The crew is listening at ${server.url}`);
wake();
const timer = setInterval(wake, 30_000); // for what waited
process.once("SIGTERM", async () => {
  clearInterval(timer);
  await server.stop();
  process.exit(0); // the queue remembers what was halfway
});
