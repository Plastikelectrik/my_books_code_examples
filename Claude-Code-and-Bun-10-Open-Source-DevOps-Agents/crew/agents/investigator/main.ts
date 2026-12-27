import { start } from "../../kit/cli";
import { investigate } from "./investigator";

/** Use: investigator FOLDER DAY CALM_UNTIL TO */
await start("investigator", async ({ engine, args }) => {
  const [folder, day, calm, to] = args;
  if (!folder || !day || !calm || !to) {
    throw new Error(
      "Use: investigator FOLDER DAY CALM_UNTIL TO",
    );
  }
  return investigate(engine, folder, { day, calm, to });
});
