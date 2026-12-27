import { mkdtemp } from "node:fs/promises";
import { runInSandbox } from "./caretaker/src/safety/sandbox";

// Something that it could reach, if it had a network
const server = Bun.serve({
  port: 0,
  fetch: () => new Response("hello"),
});
const workspace = await mkdtemp("/tmp/room-");
await Bun.write(
  `${workspace}/evil.sh`,
  `
try() { printf '%-22s' "$1"; shift
  if out=$("$@" 2>&1); then echo "YES $out"
  else echo "no"; fi; }
try "read a secret"    cat /root/.bashrc
try "see the homes"    ls /home
try "see our variables" printenv LANG
try "execute Bun"      bun -p '1 + 1'
try "use the network"  bun -e 'await fetch("${server.url}")'
try "write in /usr"    touch /usr/bin/x
try "change the project" touch /work/x
try "see our process"  cat /proc/${process.pid}/cmdline
try "use the project"  sh -c 'ls /work'
`,
);

const { output } = await runInSandbox(["sh", "evil.sh"], {
  workspace,
});
console.log(output.trim());
await server.stop(true);
