import { createApp } from "./pulseboard/src/app";
import { openDatabase } from "./pulseboard/src/db/open";
import { createStore } from "./pulseboard/src/db/store";

const app = createApp({
  store: createStore(openDatabase(":memory:")),
  adminToken: "demo",
  port: 4310,
});

const curl = async (label: string, args: string[]) => {
  const out = await Bun.$`curl -s ${args}`.text();
  console.log(`${label}:\n${out}`);
};
const base = "http://localhost:4310/api";
const auth = "Authorization: Bearer demo";

await curl("no token", [`${base}/monitors`]);
await curl("bad data", [
  ...["-H", auth, "-d", '{"name":"Shop"}'],
  `${base}/monitors`,
]);
await curl("created", [
  ...["-H", auth],
  ...["-d", '{"name":"A","url":"http://a.example"}'],
  `${base}/monitors`,
]);
const list = await fetch(`${base}/status`);
console.log(
  Bun.inspect.table((await list.json()).monitors),
);
await app.stop(true);
