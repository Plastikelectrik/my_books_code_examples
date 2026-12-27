export interface Board {
  list(
    issue: number,
  ): Promise<{ id: number; body: string }[]>;
  add(
    issue: number,
    body: string,
  ): Promise<{ id: number }>;
}

/** Can be repeated as many times as needed */
export async function publishOnce(
  board: Board,
  issue: number,
  text: string,
  key: string,
): Promise<{ id: number; isNew: boolean }> {
  // An HTML comment: the forge saves it and does not show it
  const mark = `<!-- caretaker:${key} -->`;
  const existing = await board.list(issue);
  const same = existing.find((c) =>
    c.body.includes(mark),
  );
  if (same) return { id: same.id, isNew: false };
  const { id } = await board.add(
    issue,
    `${text}\n\n${mark}`,
  );
  return { id, isNew: true };
}
