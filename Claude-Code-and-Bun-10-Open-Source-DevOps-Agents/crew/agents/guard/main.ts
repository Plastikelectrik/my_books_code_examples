import { start } from "../../kit/cli";
import { run } from "../../kit/run";
import { apply, review } from "./guard";

/** Use: guard review FILE | approve ID NAME | apply ID */
await start("guard", async ({ engine, gate, args }) => {
  const [action, what = "", name = ""] = args;
  const cwd = process.cwd();
  switch (action) {
    case "review": {
      const command = [
        "git",
        "diff",
        "HEAD~1",
        "--",
        "*.tf",
      ];
      const { out } = await run(command, { cwd });
      return review(engine, gate, cwd, what, out);
    }
    case "approve": {
      if (!name) throw new Error("Say who approves it");
      const ok = gate.approve(what, name);
      return {
        ok,
        text: ok ? `Approved by ${name}` : "Not waiting",
      };
    }
    case "apply":
      return {
        ok: true,
        text: await apply(gate, cwd, what),
      };
    default:
      throw new Error(
        "Use: guard review | approve | apply",
      );
  }
});
