import { readFile } from "node:fs/promises";
import { load } from "./vein.js";

const at = (name) => new URL(name, import.meta.url);
const summarize = await load(await readFile(at("vein.wasm")));

const log = await readFile(at("../samples.log"));
const s = summarize(log);
console.log(`${s.lines} lines, ${s.errors} errors`);
console.log(s.kinds[0]);

// Many times, to see if we lose memory
for (let i = 0; i < 200; i++) summarize(log);
console.log(summarize("not a log").strange, "strange");
