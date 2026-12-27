import { study } from "./crew/agents/flaky/study";
import { bunRunner } from "./crew/agents/flaky/runs";
import { flakyShop } from "./crew/tools/flaky-shop";

const root = await flakyShop();
const { flaky, broken } = await study(
  bunRunner(root),
  40,
);
for (const f of flaky) {
  console.log(f.id);
  console.log(
    `  fails ${Math.round(f.rate * 100)}% of the time`,
  );
  console.log(`  family: ${f.family}`);
  console.log(
    `  culprit: ${f.culprits.join(", ") || "unknown"}`,
  );
}
console.log("broken:", broken.length);
