import { start } from "../../kit/cli";
import { openDatabase } from "../../kit/ledger";
import { must } from "../../kit/run";
import { investigate } from "./detective";
import { openMemory } from "./memory";

/** Use: detective LOG [LAST_GREEN_COMMIT] */
await start("detective", async ({ engine, args }) => {
  const [path, green] = args;
  if (!path)
    throw new Error("Use: detective LOG [COMMIT]");
  const log = await Bun.file(path).text();
  const diff = green
    ? await must([
        "git",
        "diff",
        "--stat",
        "-p",
        green,
        "HEAD",
      ])
    : undefined;
  const data = process.env.CREW_DATA ?? ".crew";
  const memory = openMemory(
    openDatabase(`${data}/crew.sqlite`),
  );
  const secrets = Object.entries(process.env)
    .filter(([name]) =>
      /TOKEN|SECRET|PASSWORD|KEY$/.test(name),
    )
    .map(([, value]) => value!);
  return investigate(
    engine,
    { log, diff, secrets },
    memory,
  );
});
