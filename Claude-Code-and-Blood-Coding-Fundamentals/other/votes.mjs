function ranking(votes) {
  const times = new Map();
  for (const v of votes) {
    times.set(v, (times.get(v) ?? 0) + 1);
  }
  return [...times].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );
}

const votes = ["pizza", "soup", "pizza", "salad", "soup"];
console.log(ranking(votes));
