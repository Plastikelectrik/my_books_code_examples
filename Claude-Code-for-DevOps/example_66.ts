// Book: Claude Code for DevOps — Example 66
import { query } from "@anthropic-ai/claude-agent-sdk";

async function main(): Promise<void> {
  const run = query({
    prompt: "Why are rates-worker pods restarting " +
      "in namespace rates? Be brief.",
    options: {
      cwd: "/srv/repos/lumen-platform",
      allowedTools: [
        "Read", "Glob", "Grep",
        "Bash(kubectl get *)",
        "Bash(kubectl describe *)",
      ],
      permissionMode: "dontAsk",
      maxTurns: 20,
      model: "sonnet",
    },
  });

  for await (const msg of run) {
    if (msg.type === "result") {
      console.log(msg.subtype === "success"
        ? msg.result : `failed: ${msg.subtype}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
