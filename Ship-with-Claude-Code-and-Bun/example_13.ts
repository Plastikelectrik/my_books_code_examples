import { $ } from "bun";

await Bun.write("notes.txt", "milk\nbread\ncoffee\n");
const file = Bun.file("notes.txt");
console.log(file.size, "bytes");
console.log((await file.text()).trim().split("\n"));

const name = "my notes; echo danger.txt";
await $`cp notes.txt ${name}`;
console.log(await $`ls | grep -c danger`.text());
await Bun.file(name).delete();
