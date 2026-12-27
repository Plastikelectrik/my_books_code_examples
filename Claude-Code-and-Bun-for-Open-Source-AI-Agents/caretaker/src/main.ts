import { existsSync, mkdirSync } from "node:fs";
import { appendFile } from "node:fs/promises";
import { $ } from "bun";
import { version } from "../package.json";
import type { Caretaker } from "./caretaker/kit";
import { repairWithClaude } from "./caretaker/claude";
import { createPipeline } from "./caretaker/pipeline";
import { createWeb } from "./caretaker/web";
import { createGitHub } from "./forge/github";
import { modelFromEnv } from "./model/env";
import { createDaily } from "./runs/daily";
import { openDatabase } from "./runs/db";
import { openQueue } from "./runs/queue";
import { workOnce } from "./runs/worker";
import { createApprovals } from "./safety/approvals";
import { checkSandbox } from "./safety/selfcheck";

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value)
    throw new Error(`Set ${name}. See .env.example`);
  return value;
}

const project = required("GITHUB_REPOSITORY");
const token = required("GITHUB_TOKEN");
const webhookSecret = required("WEBHOOK_SECRET");
const password = required("PASSWORD");
const data = process.env.DATA ?? "data";



await checkSandbox(); // before anything else
mkdirSync(data, { recursive: true });
const db = openDatabase(`${data}/caretaker.sqlite`);
const daily = createDaily(db, {
  limit: Number(process.env.DAILY_LIMIT ?? 5_000_000),
});
const model = daily.model(modelFromEnv());
const { MODEL_SMALL, MODEL_SMALL_URL } = process.env;
const small = MODEL_SMALL
  ? daily.model(modelFromEnv({
      ...process.env,
      MODEL: MODEL_SMALL,
      MODEL_URL: MODEL_SMALL_URL ?? process.env.MODEL_URL,
    }))
  : undefined;

const repository = `${data}/project`;
const site =
  process.env.GITHUB_URL ?? "https://github.com";
const remote = `${site}/${project}.git`;
// Git also reads its configuration from the environment. In
// the arguments, any user of the computer could see the key
const basic = btoa(`x-access-token:${token}`);
const gitEnv = {
  GIT_CONFIG_COUNT: "1",
  GIT_CONFIG_KEY_0: "http.extraHeader",
  GIT_CONFIG_VALUE_0: `Authorization: Basic ${basic}`,
};
const withKey = { ...process.env, ...gitEnv };
if (!(await Bun.file(`${repository}/HEAD`).exists())) {
  await $`git clone -q --mirror ${remote} ${repository}`.env(
    withKey,
  );
}

/** Dependencies, without executing anything of theirs */
async function setup(folder: string) {
  if (!(await Bun.file(`${folder}/bun.lock`).exists()))
    return;
  const exclude = `${folder}/.git/info/exclude`;
  await appendFile(exclude, "\nnode_modules\n");
  await $`bun install --frozen-lockfile --ignore-scripts`
    .cwd(folder)
    .quiet();
}

const queue = openQueue(db);
const approvals = createApprovals(db);
const app: Caretaker = {
  db,
  model,
  small,
  repair:
    process.env.REPAIR_WITH === "claude"
      ? repairWithClaude
      : undefined,
  forge: createGitHub({
    repository: project,
    token,
    api: process.env.GITHUB_API,
  }),
  repository,
  remote,
  gitEnv,
  setup,
  traces: `${data}/traces`,
  secrets: [token, basic, webhookSecret, password],
  version,
  notify: async (text) => console.log(`NOTICE ${text}`),
};
const pipeline = createPipeline(app);
const handlers = {
  async issue(...args: Parameters<typeof pipeline>) {
    await $`git fetch -q --prune`
      .cwd(repository)
      .env(withKey)
      .quiet();
    await pipeline(...args);
  },
};
const web = createWeb({
  queue,
  approvals,
  webhookSecret,
  password,
  port: Number(process.env.PORT ?? 3000),
});
console.log(
  `Caretaker ${version} with ${model.name}, ${web.url}`,
);

/** touch data/PAUSE stops it. rm data/PAUSE starts it */
const isPaused = () => existsSync(`${data}/PAUSE`);

// On closing, the current job returns to the queue
const stop = new AbortController();
for (const name of ["SIGINT", "SIGTERM"] as const) {
  process.once(name, () =>
    stop.abort(new Error("closing")),
  );
}
while (!stop.signal.aborted) {
  const options = { queue, handlers, log: console.log };
  const canWork = !isPaused() && daily.canStart();
  const worked =
    canWork && (await workOnce(options, stop.signal));
  if (!worked) await Bun.sleep(1000);
}
await web.stop();
db.close();
