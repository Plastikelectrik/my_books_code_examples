import {
  createDossier,
  CITATION,
} from "./crew/kit/dossier";
import { scriptedEngine } from "./crew/kit/scripted";

/** Asks for a cause, and accepts it only with real evidence */
async function explain(
  engine: ReturnType<typeof scriptedEngine>,
) {
  const dossier = createDossier();
  dossier.add(
    "log",
    "npm ERR! 404 Not Found: left-pad@9.9.9",
  );
  const { value } = await engine.ask({
    role: "Find the cause",
    task: dossier.render(),
    shape: {
      type: "object",
      fields: {
        cause: { type: "string" },
        proof: { type: "array", items: CITATION },
      },
    },
  });
  const faults = dossier.unfounded(value.proof);
  return faults.length > 0
    ? `Unknown. (Discarded: ${faults.join("; ")})`
    : value.cause;
}

const honest = scriptedEngine({
  cause: "The version 9.9.9 does not exist",
  proof: [
    {
      item: "E1",
      quote: "404 Not Found: left-pad@9.9.9",
    },
  ],
});
const liar = scriptedEngine({
  cause: "The registry was down for maintenance",
  proof: [
    { item: "E1", quote: "503 Service Unavailable" },
  ],
});
const lazy = scriptedEngine({
  cause: "Network, surely",
  proof: [],
});

console.log(await explain(honest));
console.log(await explain(liar));
console.log(await explain(lazy));
