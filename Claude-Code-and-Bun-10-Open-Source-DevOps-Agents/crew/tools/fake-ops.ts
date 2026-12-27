import { chmod, rm } from "node:fs/promises";

const LOGS = `#!/bin/sh
cd "$(dirname "$0")/.."
from="logs/$2"; to="archive/$2"; mkdir -p "$to"
case "$1" in
  archive) for f in "$from"/old*; do [ -e "$f" ] && mv "$f" "$to"; done; true;;
  is-archived) ! ls "$from"/old* >/dev/null 2>&1;;
  restore) for f in "$to"/*; do [ -e "$f" ] && mv "$f" "$from"; done; true;;
  purge) rm -f "$to"/*;;
esac
`;
const COLLECTOR = `#!/bin/sh
cd "$(dirname "$0")/.."
case "$1" in
  restart) echo restarted;;
  is-running) if [ -e broken-collector ]
    then echo "the collector does not answer"; exit 1; fi;;
esac
`;

/** Small programs that pretend to operate a service */
export async function fakeOps(
  root: string,
): Promise<string> {
  await rm(root, { recursive: true, force: true });
  await Bun.write(`${root}/ops/logs`, LOGS);
  await Bun.write(`${root}/ops/collector`, COLLECTOR);
  await chmod(`${root}/ops/logs`, 0o755);
  await chmod(`${root}/ops/collector`, 0o755);
  for (const name of [
    "old-1.log",
    "old-2.log",
    "today.log",
  ]) {
    await Bun.write(`${root}/logs/catalog/${name}`, name);
  }
  return root;
}

if (import.meta.main) await fakeOps(process.argv[2]!);
