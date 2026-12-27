import { start } from "../../kit/cli";
import { prepare, publish } from "./captain";

/** Use: captain prepare | waiting | approve ID NAME | publish ID */
await start("captain", async ({ engine, gate, args }) => {
  const [action, id = "", name = ""] = args;
  const cwd = process.cwd();
  switch (action) {
    case "prepare": {
      const now = process.env.CREW_NOW;
      const date = now ? new Date(now) : new Date();
      return prepare(engine, gate, cwd, { now: date });
    }
    case "waiting":
      return {
        ok: true,
        text: gate
          .waiting()
          .map((p) => p.id)
          .join("\n"),
      };
    case "approve": {
      if (!name) throw new Error("Say who approves it");
      const ok = gate.approve(id, name);
      return {
        ok,
        text: ok ? `Approved by ${name}` : "Not waiting",
      };
    }
    case "publish":
      return {
        ok: true,
        text: await publish(gate, cwd, id),
      };
    default:
      throw new Error(
        "Use: captain prepare | approve | publish",
      );
  }
});
