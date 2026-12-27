import { start } from "../../kit/cli";
import { must } from "../../kit/run";
import { review } from "./reviewer";

/** Use: reviewer FILE.diff, or reviewer BASE_COMMIT */
await start("reviewer", async ({ engine, args }) => {
  const [what] = args;
  if (!what)
    throw new Error("Use: reviewer FILE.diff | COMMIT");
  const diff = (await Bun.file(what).exists())
    ? await Bun.file(what).text()
    : await must([
        "git",
        "diff",
        "--no-ext-diff",
        `${what}...HEAD`,
      ]);
  return review(engine, diff);
});
