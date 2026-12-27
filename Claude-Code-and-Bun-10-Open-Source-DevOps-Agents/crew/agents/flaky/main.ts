import { start } from "../../kit/cli";
import { hunt } from "./hunter";

/** Use: flaky [RUNS] */
await start("flaky", ({ engine, args }) =>
  hunt(engine, process.cwd(), Number(args[0] ?? 60)),
);
