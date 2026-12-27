import type { Database } from "bun:sqlite";

const DAYS = 14;

export function createSessionTable(db: Database) {
  db.run(`CREATE TABLE IF NOT EXISTS sessions (
    id_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  ) STRICT`);
}

const sha256 = (text: string) =>
  new Bun.CryptoHasher("sha256")
    .update(text)
    .digest("hex");

export class Sessions {
  constructor(private db: Database) {}

  create(userId: number): string {
    const bytes = crypto.getRandomValues(
      new Uint8Array(32),
    );
    const token = bytes.toBase64({
      alphabet: "base64url",
    });
    const expires =
      Date.now() + DAYS * 24 * 60 * 60 * 1000;
    this.db
      .query("INSERT INTO sessions VALUES (?, ?, ?)")
      .run(sha256(token), userId, expires);
    return token;
  }

  findUser(token: string): number | null {
    const row = this.db
      .query<{ user_id: number }, [string, number]>(
        `SELECT user_id FROM sessions
         WHERE id_hash = ? AND expires_at > ?`,
      )
      .get(sha256(token), Date.now());
    return row?.user_id ?? null;
  }

  destroy(token: string) {
    this.db
      .query("DELETE FROM sessions WHERE id_hash = ?")
      .run(sha256(token));
  }
}
