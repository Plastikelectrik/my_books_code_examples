import { start } from "../../kit/cli";
import { engineBuilder, operate } from "./surgeon";

/** Use: surgeon [Dockerfile] [--build] */
await start("surgeon", async ({ engine, args }) => {
  const path =
    args.find((a) => !a.startsWith("--")) ?? "Dockerfile";
  const build = args.includes("--build")
    ? engineBuilder(process.cwd())
    : undefined;
  return operate(
    engine,
    await Bun.file(path).text(),
    build,
  );
});
