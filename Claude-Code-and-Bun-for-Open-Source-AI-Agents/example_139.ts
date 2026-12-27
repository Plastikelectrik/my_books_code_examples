/** Average cost, if the large one costs 1 */
const cascade = (small: number, right: number) =>
  small + (1 - right);

console.log("small costs   right 90%   60%   30%");
for (const small of [0.05, 0.2, 0.5]) {
  const row = [0.9, 0.6, 0.3].map((right) =>
    cascade(small, right).toFixed(2).padStart(6),
  );
  console.log(`${small}`.padEnd(14), ...row);
}
