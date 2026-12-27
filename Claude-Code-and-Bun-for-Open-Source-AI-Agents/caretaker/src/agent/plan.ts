import { s } from "./schema";
import { ToolError, defineTool } from "./tool";

export interface Task {
  text: string;
  state: "pending" | "active" | "done";
}

const SIGN = {
  pending: "[ ]",
  active: "[>]",
  done: "[x]",
};

export function createPlan() {
  let tasks: Task[] = [];

  const tool = defineTool({
    name: "update_plan",
    description:
      "Write the complete list of steps and their state. " +
      "Use it for work with 3 or more steps: at the start, " +
      "and each time that a step is finished. Exactly one " +
      "step is active, unless all are done.",
    input: s.object({
      tasks: s.list(
        "all the steps, in order",
        s.object({
          text: s.string(
            "a result, not an activity",
            200,
          ),
          state: s.oneOf("state", [
            "pending",
            "active",
            "done",
          ]),
        }),
      ),
    }),
    run(input) {
      const next = input.tasks;
      if (next.length === 0 || next.length > 12) {
        throw new ToolError(
          "tasks: must have from 1 to 12 steps",
        );
      }
      const active = next.filter(
        (t) => t.state === "active",
      );
      const isOver = next.every(
        (t) => t.state === "done",
      );
      if (!isOver && active.length !== 1) {
        throw new ToolError(
          `tasks: ${active.length} are active, must be 1`,
        );
      }
      const lost = tasks.filter(
        (old) =>
          old.state !== "done" &&
          !next.some((t) => t.text === old.text),
      );
      tasks = next;
      const lines = next.map(
        (t) => `${SIGN[t.state]} ${t.text}`,
      );
      if (lost.length > 0) {
        const names = lost
          .map((t) => `"${t.text}"`)
          .join(", ");
        lines.push(
          `Note: ${names} disappeared without being done`,
        );
      }
      return lines.join("\n");
    },
  });

  return {
    tool,
    get tasks(): readonly Task[] {
      return tasks;
    },
    pending: () =>
      tasks.filter((t) => t.state !== "done"),
  };
}
