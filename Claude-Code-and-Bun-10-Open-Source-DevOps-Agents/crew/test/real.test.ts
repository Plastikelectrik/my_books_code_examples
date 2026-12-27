import { expect, test } from "bun:test";
import { claudeEngine } from "../kit/claude";

const isWanted = process.env.REAL_CLAUDE === "yes";

test.skipIf(!isWanted)(
  "the real Claude Code answers with our shape",
  async () => {
    const { value, usd } = await claudeEngine().ask({
      role: "Answer with the form.",
      task: "How many legs has a spider? Is it an insect?",
      shape: {
        type: "object",
        fields: {
          legs: { type: "integer" },
          insect: { type: "boolean" },
        },
      },
      usd: 0.2,
    });
    expect(value).toEqual({ legs: 8, insect: false });
    expect(usd).toBeGreaterThanOrEqual(0);
  },
  120_000,
);
