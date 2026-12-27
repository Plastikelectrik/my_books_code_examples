import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { load } from "./vein.js";

const native = process.argv[2];
const at = (name) => new URL(name, import.meta.url);
const summarize = await load(await readFile(at("vein.wasm")));
const log = await readFile(at("../samples.log"));

// Random numbers that can be repeated
let seed = 7;
const pick = (n) => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return (seed >>> 8) % n;
};

let rounds = 0;
for (; rounds < 100; rounds++) {
  // A piece of the log, with some bytes broken
  const from = pick(log.length - 5000);
  const piece = Buffer.from(log.subarray(from, from + 5000));
  for (let i = 0; i < 20; i++) piece[pick(5000)] = pick(256);

  const theirs = summarize(piece);
  const run = spawnSync(native, ["--json", "-n", "10", "-"],
    { input: piece, encoding: "utf8" });
  const a = JSON.stringify(theirs);
  const b = JSON.stringify(JSON.parse(run.stdout));
  if (a !== b) {
    console.log(`round ${rounds}: different\n${a}\n${b}`);
    process.exit(1);
  }
}
console.log(`${rounds} damaged logs, the same answers`);
