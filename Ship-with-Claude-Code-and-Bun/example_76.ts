type Site = { name: string; ms: number };
const sites: Site[] = [
  { name: "fast", ms: 5 },
  { name: "slow", ms: 90 },
];
const visits: Record<string, number> = {
  fast: 0,
  slow: 0,
};
let active = 0;
let highest = 0;

async function round() {
  await Promise.all(
    sites.map(async (site) => {
      highest = Math.max(highest, ++active);
      await Bun.sleep(site.ms); // the visit
      active--;
      visits[site.name]!++;
      if (visits[site.name] === 2)
        throw new Error(site.name);
    }),
  );
}

const errors: string[] = [];
const timer = setInterval(() => {
  round().catch((error) => errors.push(error.message));
}, 20);
await Bun.sleep(200);
clearInterval(timer);
await Bun.sleep(100);

console.log(
  "visits to slow at the same time:",
  highest > 2,
);
console.log(
  "errors that somebody noticed:",
  errors.length,
);
console.log("the interval was respected:", highest <= 2);
