import { start } from "../../kit/cli";
import { keep } from "./keeper";

await start("keeper", ({ engine }) =>
  keep(engine, process.cwd()),
);
