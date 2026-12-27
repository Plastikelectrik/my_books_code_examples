import { server } from "./server";

const html = await (await fetch(server.url)).text();
const script = html.match(/src="([^"]+\.js)"/)![1]!;
const style = html.match(/href="([^"]+\.css)"/)![1]!;

const js = await fetch(new URL(script, server.url));
const css = await fetch(new URL(style, server.url));

console.log("script:", js.headers.get("content-type"));
console.log(
  "includes React:",
  (await js.text()).length > 100_000,
);
console.log("style: ", css.headers.get("content-type"));
console.log("source hidden:", !html.includes("app.tsx"));
await server.stop(true);
