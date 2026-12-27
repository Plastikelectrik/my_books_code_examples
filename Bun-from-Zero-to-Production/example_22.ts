async function fakeQuery(name: string, ms: number) {
  await Bun.sleep(ms);
  return name;
}

async function time(
  label: string,
  work: () => Promise<unknown>,
) {
  const start = performance.now();
  await work();
  const ms = performance.now() - start;
  console.log(
    label,
    "about",
    Math.round(ms / 100) * 100,
    "ms",
  );
}

await time("one by one:", async () => {
  await fakeQuery("user", 100);
  await fakeQuery("tasks", 100);
  await fakeQuery("stats", 100);
});

await time("together:  ", () =>
  Promise.all([
    fakeQuery("user", 100),
    fakeQuery("tasks", 100),
    fakeQuery("stats", 100),
  ]),
);
