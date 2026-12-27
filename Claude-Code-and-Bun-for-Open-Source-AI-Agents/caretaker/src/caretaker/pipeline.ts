import { $ } from "bun";
import { openJournal } from "../runs/journal";
import { publishOnce } from "../runs/publish";
import type { Handler } from "../runs/worker";
import { createApprovals } from "../safety/approvals";
import { Suspended } from "../safety/gate";
import type { Caretaker } from "./kit";
import { prepare, publish } from "./publish";
import { repair } from "./repair";
import { reproduce } from "./reproduce";
import { triage } from "./triage";

const ASK = {
  version: "Which version do you use?",
  steps: "Which steps do you follow, one by one?",
  error: "What is the exact text of the error?",
  example: "Can you add a small example that shows it?",
};
const ROUNDS = 3;

export function createPipeline(
  caretaker: Caretaker,
): Handler {
  const approvals = createApprovals(caretaker.db);

  return async (job, signal) => {
    const { issue: number } = JSON.parse(job.payload) as {
      issue: number;
    };
    const run = String(job.id);
    const journal = openJournal(caretaker.db, run);
    /** Each stage is executed once, although we start again */
    const stage = <T>(
      name: string,
      work: () => Promise<T>,
    ) => journal.step(name, number, work);

    // The project does not change during the run
    const revision = await stage("revision", async () => {
      const { repository } = caretaker;
      const text = await $`git rev-parse HEAD`
        .cwd(repository)
        .text();
      return text.trim();
    });
    const app: Caretaker = { ...caretaker, revision };
    const issue = await stage("read", () =>
      app.forge.issue(number),
    );
    const { kind, missing } = await stage("triage", () =>
      triage(app.small ?? app.model, issue, signal),
    );

    if (kind === "security") {
      await stage("warn", () =>
        app.notify(`#${number} may be about security`),
      );
      return;
    }
    if (kind === "bug" && missing.length > 0) {
      // Every word was written by us: no approval is needed
      const list = missing
        .map((m) => `- ${ASK[m]}`)
        .join("\n");
      const text = `Thanks for the report. We need:\n${list}`;
      await publishOnce(
        app.forge,
        number,
        text,
        `${run}:ask`,
      );
      return;
    }
    if (kind !== "bug") return;

    const evidence = await stage("reproduce", () =>
      reproduce(app, run, issue, signal),
    );
    if (!evidence) {
      await stage("lost", () =>
        app.notify(`#${number} could not be reproduced`),
      );
      return;
    }

    const correct = app.repair ?? repair;
    let feedback = "";
    for (let round = 1; round <= ROUNDS; round++) {
      const fix = await stage(`repair-${round}`, () =>
        correct(app, run, round,
          evidence,
          feedback,
          signal,
        ),
      );
      if (!fix) break;
      const { title, body, problems } = prepare(
        app,
        number,
        fix,
      );
      if (problems.length > 0) {
        throw new Error(
          `It cannot go out: ${problems.join(", ")}`,
        );
      }
      const answer = approvals.request(
        run,
        {
          type: "tool_use",
          id: `publish-${round}`,
          name: "propose_change",
          input: {
            issue: number,
            title,
            body,
            diff: fix.diff,
            test: evidence.content,
          },
        },
        "it is published in the name of the project",
      );
      if (answer.state === "pending")
        throw new Suspended(answer);
      if (answer.state === "approved") {
        await stage("publish", () =>
          publish(app, run, number, evidence, fix),
        );
        return;
      }
      // A rejection without a reason ends here
      if (!answer.note) return;
      feedback = answer.note;
    }
    await stage("give-up", () =>
      app.notify(
        `#${number} was reproduced, but not corrected`,
      ),
    );
  };
}
