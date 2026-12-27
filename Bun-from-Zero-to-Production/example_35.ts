import { rename } from "node:fs/promises";

export async function writeSafely(
  path: string,
  data: string,
) {
  const temporary = `${path}.${process.pid}.tmp`;
  await Bun.write(temporary, data);
  await rename(temporary, path);
}

await writeSafely("state.json", '{"version":1}');
await writeSafely("state.json", '{"version":2}');
console.log(await Bun.file("state.json").text());
