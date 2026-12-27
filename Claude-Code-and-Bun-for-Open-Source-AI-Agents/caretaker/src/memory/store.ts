import { Database } from "bun:sqlite";

export type Kind = "doc" | "issue" | "note";

export interface Entry {
  id: number;
  kind: Kind;
  /** Where it comes from: a path, an address, or a run */
  source: string;
  title: string;
  text: string;
  createdAt: number;
}
export interface Found extends Entry {
  /** A fragment around the words that were found */
  excerpt: string;
}

export type Memory = ReturnType<typeof openMemory>;

/** Converts free text into a query that never fails */
export function toQuery(
  text: string,
  join: "AND" | "OR",
): string {
  const words = text
    .toLowerCase()
    .match(/[\p{L}\p{N}_]{2,}/gu);
  return [...new Set(words ?? [])]
    .slice(0, 20)
    .map((word) => `"${word}"`)
    .join(` ${join} `);
}

const FIELDS = `e.id, e.kind, e.source, e.title, e.text,
  e.created_at AS createdAt`;

export function openMemory(path: string) {
  const db = new Database(path, { strict: true });
  db.run("PRAGMA journal_mode = WAL");
  db.run(`CREATE TABLE IF NOT EXISTS entries (
    id INTEGER PRIMARY KEY,
    kind TEXT NOT NULL CHECK (kind IN ('doc','issue','note')),
    source TEXT NOT NULL,
    title TEXT NOT NULL,
    text TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    UNIQUE (kind, source)
  ) STRICT`);
  db.run(`CREATE VIRTUAL TABLE IF NOT EXISTS entries_fts
    USING fts5(title, text, content='entries',
      content_rowid='id', tokenize='porter unicode61')`);
  // The index follows the table by itself
  db.run(`CREATE TRIGGER IF NOT EXISTS entries_add
    AFTER INSERT ON entries BEGIN
      INSERT INTO entries_fts (rowid, title, text)
      VALUES (new.id, new.title, new.text);
    END`);
  db.run(`CREATE TRIGGER IF NOT EXISTS entries_remove
    AFTER DELETE ON entries BEGIN
      INSERT INTO entries_fts (entries_fts, rowid, title, text)
      VALUES ('delete', old.id, old.title, old.text);
    END`);

  const remove = db.query(
    "DELETE FROM entries WHERE kind = ? AND source = ?",
  );
  const insert = db.query<
    { id: number },
    (string | number)[]
  >(
    `INSERT INTO entries
       (kind, source, title, text, created_at)
     VALUES (?, ?, ?, ?, ?) RETURNING id`,
  );
  const find = db.query<Found, (string | number)[]>(
    // The title is worth three times more than the text
    `SELECT ${FIELDS},
       snippet(entries_fts, 1, '', '', ' … ', 24) AS excerpt
     FROM entries_fts f JOIN entries e ON e.id = f.rowid
     WHERE entries_fts MATCH ?1 AND e.kind = ?2
     ORDER BY bm25(entries_fts, 3.0, 1.0), e.id LIMIT ?3`,
  );

  return {
    /** Saves an entry. The same source replaces the old one */
    save: db.transaction(
      (
        entry: Omit<Entry, "id" | "createdAt">,
        now: number,
      ) => {
        remove.run(entry.kind, entry.source);
        const { kind, source, title, text } = entry;
        return insert.get(kind, source, title, text, now)!
          .id;
      },
    ),

    /** First with all the words. If there are few, with any */
    search(kind: Kind, text: string, limit = 5): Found[] {
      const strict = toQuery(text, "AND");
      if (!strict) return [];
      const exact = find.all(strict, kind, limit);
      if (exact.length >= limit) return exact;
      const seen = new Set(exact.map((e) => e.id));
      const wide = find
        .all(toQuery(text, "OR"), kind, limit)
        .filter((e) => !seen.has(e.id));
      return [...exact, ...wide].slice(0, limit);
    },

    get(id: number): Entry | null {
      return db
        .query<Entry, [number]>(
          `SELECT ${FIELDS} FROM entries e WHERE e.id = ?`,
        )
        .get(id);
    },

    forget(kind: Kind, source: string) {
      remove.run(kind, source);
    },

    list(kind: Kind): Entry[] {
      return db
        .query<Entry, [string]>(
          `SELECT ${FIELDS} FROM entries e
           WHERE e.kind = ?
           ORDER BY e.created_at DESC, e.id DESC`,
        )
        .all(kind);
    },
    close: () => db.close(),
  };
}
