/** Each list gives points according to the position */
function fuse(lists: string[][], k = 60): string[] {
  const points = new Map<string, number>();
  for (const list of lists) {
    for (const [i, id] of list.entries()) {
      points.set(
        id,
        (points.get(id) ?? 0) + 1 / (k + i + 1),
      );
    }
  }
  return [...points]
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => id);
}

function cosine(a: number[], b: number[]): number {
  let dot = 0;
  let [na, nb] = [0, 0];
  for (const [i, x] of a.entries()) {
    dot += x * b[i]!;
    na += x * x;
    nb += b[i]! ** 2;
  }
  return dot / Math.sqrt(na * nb);
}

// Invented vectors: [identity, speed, files]
const vectors: Record<string, number[]> = {
  "#3 slow login": [0.9, 0.9, 0],
  "#7 slow export": [0, 0.9, 0.8],
  "#8 lost password": [1, 0, 0],
};
const question = [0.8, 0.9, 0.1]; // "signing in takes forever"

const byMeaning = Object.keys(vectors).sort(
  (a, b) =>
    cosine(vectors[b]!, question) -
    cosine(vectors[a]!, question),
);
const byWords = ["#7 slow export", "#3 slow login"];
const show = (list: string[]) => list.join(", ");
console.log("meaning: ", show(byMeaning));
console.log("words:   ", show(byWords));
console.log(
  "together:",
  show(fuse([byMeaning, byWords])),
);
