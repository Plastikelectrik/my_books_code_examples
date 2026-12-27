/** Gigabytes for the weights, plus 20% for the context */
function memoryGb(
  billions: number,
  bits: number,
): number {
  return ((billions * bits) / 8) * 1.2;
}

console.log("billions  16 bits   8 bits   4 bits");
for (const size of [4, 8, 14, 27, 70]) {
  const cells = [16, 8, 4].map((bits) =>
    `${memoryGb(size, bits).toFixed(0)} GB`.padStart(8),
  );
  console.log(String(size).padStart(8), cells.join(" "));
}
