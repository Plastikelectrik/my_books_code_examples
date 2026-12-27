import type { Database } from "bun:sqlite";

export interface User {
  id: number;
  email: string;
}

const SESSION_MS = 14 * 24 * 60 * 60 * 1000;

const fingerprint = (token: string) =>
  new Bun.CryptoHasher("sha256")
    .update(token)
    .digest("hex");

export class Auth {
  #dummy = Bun.password.hash(crypto.randomUUID());

  constructor(private db: Database) {}

  async register(email: string, password: string) {
    const hash = await Bun.password.hash(password);
    this.db
      .query(
        `INSERT INTO users (email, password) VALUES (?, ?)
         ON CONFLICT DO NOTHING`,
      )
      .run(email, hash);
  }

  /** Returns a session token, or null if not valid */
  async login(email: string, password: string) {
    const row = this.db
      .query<{ id: number; password: string }, [string]>(
        "SELECT id, password FROM users WHERE email = ?",
      )
      .get(email);
    const hash = row?.password ?? (await this.#dummy);
    const valid = await Bun.password.verify(
      password,
      hash,
    );
    if (!row || !valid) return null;

    const bytes = crypto.getRandomValues(
      new Uint8Array(32),
    );
    const token = bytes.toBase64({
      alphabet: "base64url",
    });
    this.db
      .query("INSERT INTO sessions VALUES (?, ?, ?)")
      .run(
        fingerprint(token),
        row.id,
        Date.now() + SESSION_MS,
      );
    return token;
  }

  findUser(token: string | null): User | null {
    if (!token) return null;
    return this.db
      .query<User, [string, number]>(
        `SELECT u.id, u.email FROM sessions s
         JOIN users u ON u.id = s.user_id
         WHERE s.token_hash = ? AND s.expires_at > ?`,
      )
      .get(fingerprint(token), Date.now());
  }

  logout(token: string) {
    this.db
      .query("DELETE FROM sessions WHERE token_hash = ?")
      .run(fingerprint(token));
  }

  deleteExpired() {
    this.db
      .query("DELETE FROM sessions WHERE expires_at <= ?")
      .run(Date.now());
  }
}
