import { start } from "../../kit/cli";
import { diagnose } from "./doctor";
import { openCluster } from "./kube";

/** Use: doctor CONTEXT NAMESPACE */
await start("doctor", async ({ engine, args }) => {
  const [context, namespace] = args;
  if (!context || !namespace) {
    throw new Error("Use: doctor CONTEXT NAMESPACE");
  }
  const bin = process.env.CREW_KUBECTL;
  return diagnose(
    engine,
    openCluster({ context, namespace, bin }),
  );
});
