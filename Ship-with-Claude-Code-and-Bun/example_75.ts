import { openDatabase } from "./pulseboard/src/db/open";
import { createStore } from "./pulseboard/src/db/store";
import { createEngine } from "./pulseboard/src/monitor/engine";
import { createProbe } from "./pulseboard/src/monitor/probe";

const site = () =>
  Bun.serve({
    port: 4311,
    fetch: () => new Response("hi"),
  });

const store = createStore(openDatabase(":memory:"));
const url = "http://localhost:4311/";
store.addMonitor({ name: "Demo", url, intervalSec: 30 });

let minute = 0;
const engine = createEngine({
  store,
  probe: createProbe(500),
  now: () => minute * 60_000,
  notify: async (alert) => {
    console.log(
      `   ALERT ${alert.type}: ${alert.reason}`,
    );
    return true;
  },
});

let server: ReturnType<typeof site> | null = site();
for (minute = 1; minute <= 6; minute++) {
  if (minute === 3) {
    await server!.stop(true);
    server = null;
  }
  if (minute === 5) server = site();
  engine.tick();
  await engine.idle();
  const { status } = store.statuses(0)[0]!;
  console.log(`minute ${minute}: ${status}`);
}
await server!.stop(true);
