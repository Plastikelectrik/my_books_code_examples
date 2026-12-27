import { $ } from "bun";

await $`mkdir -p notes`;
await $`echo "first note" > notes/one.txt`;
await $`echo "second note" > notes/two.txt`;

const list = await $`ls notes`.text();
console.log(list.trim().split("\n").sort());

const count = await $`cat notes/*.txt | wc -l`.text();
console.log("lines:", Number(count));
