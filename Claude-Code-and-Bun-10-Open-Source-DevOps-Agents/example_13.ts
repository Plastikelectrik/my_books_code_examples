import { createDossier } from "./crew/kit/dossier";

const dossier = createDossier();
dossier.add(
  "log of the job",
  `Step 4: bun install
error: lockfile had changes, but lockfile is frozen
Process exited with code 1`,
);
const claims = {
  "the lock file is old": {
    item: "E1",
    quote:
      "Lockfile had changes,  but lockfile is frozen",
  },
  "the network failed": {
    item: "E1",
    quote: "connection reset by registry",
  },
  "the disk is full": {
    item: "E2",
    quote: "no space left on device",
  },
};
for (const [claim, citation] of Object.entries(claims)) {
  const faults = dossier.unfounded([citation]);
  console.log(
    faults.length ? "REJECTED" : "accepted",
    claim,
  );
  for (const fault of faults)
    console.log(`         ${fault}`);
}
