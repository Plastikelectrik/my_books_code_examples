import { keep } from "./crew/agents/keeper/keeper";
import { must } from "./crew/kit/run";
import { scriptedEngine } from "./crew/kit/scripted";
import {
  NOW,
  oldShop,
  startRegistry,
} from "./crew/tools/registry";

const registry = await startRegistry();
const shop = await oldShop();

/** It reads the changelog, and adapts the code */
const engine = scriptedEngine(
  async (job: { cwd?: string }) => {
    const path = `${job.cwd}/page.ts`;
    const code = await Bun.file(path).text();
    const adapted = code
      .replace("{ slug }", "{ slugify }")
      .replace("slug(t)", "slugify({ text: t })");
    await Bun.write(path, adapted);
    return {
      adapted: true,
      summary: "slug is now slugify({ text }).",
    };
  },
);

const { text } = await keep(engine, shop, { now: NOW });
console.log(text);
console.log(
  "\nQuestions to the model:",
  engine.jobs.length,
);
const list = [
  "git",
  "branch",
  "--format=%(refname:short)",
];
const branches = await must(list, { cwd: shop });
console.log(
  "Branches:",
  branches.trim().split("\n").join(", "),
);
await registry.stop(true);
