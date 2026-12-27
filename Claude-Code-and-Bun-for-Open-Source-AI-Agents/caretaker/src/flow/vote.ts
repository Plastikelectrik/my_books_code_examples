import { pool } from "./pool";

export interface Ballot<T extends string> {
  /** The most frequent answer. Null in a tie */
  winner: T | null;
  /** From 0 to 1: how many coincided with it */
  agreement: number;
  count: Map<T, number>;
}

export async function vote<T extends string>(
  voters: (() => Promise<T>)[],
): Promise<Ballot<T>> {
  const answers = await pool(voters, voters.length, (v) =>
    v(),
  );
  const count = new Map<T, number>();
  for (const answer of answers) {
    if (!answer.ok) continue; // it counts as an abstention
    count.set(
      answer.value,
      (count.get(answer.value) ?? 0) + 1,
    );
  }
  const ranking = [...count].sort((a, b) => b[1] - a[1]);
  const [first, second] = ranking;
  // An abstention lowers the agreement: all are counted
  const agreement = (first?.[1] ?? 0) / voters.length;
  const isTie = first?.[1] === second?.[1];
  return {
    winner: first && !isTie ? first[0] : null,
    agreement,
    count,
  };
}
