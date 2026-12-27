const visit = async (site: string) => {
  await Bun.sleep(50); // a site that takes 50 ms
  return site;
};
const sites = ["a", "b", "c", "d"];

let start = performance.now();
for (const site of sites) await visit(site);
const oneByOne = performance.now() - start;

start = performance.now();
await Promise.all(sites.map(visit));
const together = performance.now() - start;

console.log(
  "one by one takes at least 200 ms:",
  oneByOne >= 199,
);
console.log(
  "together, less than 100 ms:",
  together < 100,
);
