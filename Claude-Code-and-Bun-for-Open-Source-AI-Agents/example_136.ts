/** Gigabytes for the weights */
const weights = (billions: number, bits: number) =>
  (billions * bits) / 8;

console.log("parameters   16 bits   8 bits   4 bits");
for (const billions of [8, 27, 70, 120]) {
  const row = [16, 8, 4].map((bits) =>
    `${weights(billions, bits).toFixed(0)} GB`.padStart(
      9,
    ),
  );
  console.log(`${billions}B`.padEnd(9), ...row);
}
