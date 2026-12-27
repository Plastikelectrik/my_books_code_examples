const start = new Date("2027-01-01T12:00:00Z"); // Friday

function nextRuns(expression: string, count = 2) {
  const runs: string[] = [];
  let from: Date = start;
  for (let i = 0; i < count; i++) {
    from = Bun.cron.parse(expression, from, {
      tz: "UTC",
    })!;
    runs.push(from.toISOString().slice(0, 16));
  }
  return runs;
}

console.log("every 15 min   ", nextRuns("*/15 * * * *"));
console.log(
  "weekdays at 9  ",
  nextRuns("0 9 * * MON-FRI"),
);
console.log("first of month ", nextRuns("0 0 1 * *"));
