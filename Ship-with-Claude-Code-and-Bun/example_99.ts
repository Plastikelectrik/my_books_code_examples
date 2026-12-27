import { openDatabase } from "./pulseboard/src/db/open";
import { createStore } from "./pulseboard/src/db/store";

const store = createStore(openDatabase(":memory:"));
const site = store.addMonitor({
  name: "Payments",
  url: "http://localhost:9/",
  intervalSec: 60,
})!;
const failed = {
  ok: false,
  statusCode: null,
  latencyMs: 1,
  reason: "Connection refused",
};

console.log("new       ", store.statuses(0)[0]!.status);
store.recordCheck(site, 1000, failed);
console.log("1 failure ", store.statuses(0)[0]!.status);
store.startIncident(site.id, 2000, "Connection refused");
console.log("incident  ", store.statuses(0)[0]!.status);
