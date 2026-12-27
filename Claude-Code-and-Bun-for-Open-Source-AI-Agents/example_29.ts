const SYSTEM = 2_000; // tokens of instructions and tools
const EACH = 1_500; // tokens that each turn adds

function readInTotal(turns: number, cachePrice = 1) {
  let total = 0;
  for (let turn = 1; turn <= turns; turn++) {
    const old = SYSTEM + EACH * (turn - 1);
    // What was already sent costs less if there is a cache
    total += old * cachePrice + EACH;
  }
  return total;
}
const k = (n: number) =>
  `${Math.round(n / 1000)}k`.padStart(7);

console.log(
  "turns  context    read  with a cache at 10%",
);
for (const turns of [5, 10, 20, 40, 80]) {
  console.log(
    String(turns).padStart(5),
    k(SYSTEM + EACH * turns),
    k(readInTotal(turns)),
    k(readInTotal(turns, 0.1)),
  );
}
