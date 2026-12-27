import { start } from "../../kit/cli";
import { openDatabase } from "../../kit/ledger";
import { openJournal } from "./execute";
import { carryOut, propose } from "./operator";
import { loadRunbooks } from "./runbook";

/** Use: operator propose ALERT | waiting | approve ID NAME | run ID */
await start(
  "operator",
  async ({ engine, gate, args }) => {
    const [action, what = "", name = ""] = args;
    switch (action) {
      case "propose": {
        const folder =
          process.env.CREW_RUNBOOKS ?? "runbooks";
        return propose(
          engine,
          gate,
          await loadRunbooks(folder),
          what,
        );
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
        const ok = gate.approve(what, name);
        return {
          ok,
          text: ok
            ? `Approved by ${name}`
            : "Not waiting",
        };
      }
      case "run": {
        const data = process.env.CREW_DATA ?? ".crew";
        const journal = openJournal(
          openDatabase(`${data}/crew.sqlite`),
        );
        const pauseMs = 50;
        return carryOut(
          gate,
          journal,
          what,
          process.cwd(),
          { pauseMs },
        );
      }
      default:
        throw new Error(
          "Use: operator propose | approve | run",
        );
    }
  },
);
