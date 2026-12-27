import { expect, test } from "bun:test";
import { runAgent } from "../src/agent/loop";
import { s } from "../src/agent/schema";
import { defineTool } from "../src/agent/tool";
import { modelFromEnv } from "../src/model/env";

const hasModel = Boolean(process.env.MODEL);

test.skipIf(!hasModel)(
  "a real model uses a tool and gives its result",
  async () => {
    let calls = 0;
    const code = defineTool({
      name: "get_code",
      description: "Returns the secret code",
      input: s.object({}),
      run() {
        calls++;
        return "The code is 7319";
      },
    });
    const result = await runAgent({
      model: modelFromEnv(),
      system: "Use the tools to answer.",
      tools: [code],
      task: "What is the secret code? Answer only the number.",
      maxTurns: 5,
    });
    expect(calls).toBeGreaterThan(0);
    expect(result.text).toContain("7319");
    expect(result.usage.input).toBeGreaterThan(0);
  },
  120_000,
);
