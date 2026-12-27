import { $ } from "bun";

const fromUser = "holiday; echo HACKED";

// The whole text is one argument of echo
const output = await $`echo ${fromUser}`.text();
console.log(output.trim());

// An array becomes several arguments
const names = ["my file.txt", "other.txt"];
await $`touch ${names}`;
console.log((await $`ls *.txt`.text()).trim());
