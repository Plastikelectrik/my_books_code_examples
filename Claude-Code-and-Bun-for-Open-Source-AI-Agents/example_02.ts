/** Probability of finishing well, step by step */
function success(
  steps: number,
  right: number,
  caught: number,
) {
  // A mistake that is caught gets one more attempt
  const each = right + (1 - right) * caught * right;
  return each ** steps;
}
const percent = (p: number) =>
  `${Math.round(p * 100)}%`.padStart(5);

console.log("steps  alone  half caught  90% caught");
for (const steps of [1, 5, 10, 20, 50]) {
  console.log(
    String(steps).padStart(5),
    percent(success(steps, 0.95, 0)).padStart(6),
    percent(success(steps, 0.95, 0.5)).padStart(12),
    percent(success(steps, 0.95, 0.9)).padStart(11),
  );
}
