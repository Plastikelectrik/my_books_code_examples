import type { Database } from "bun:sqlite";
import { weight } from "../model/budget";
import type { Model } from "../model/types";

export function createDaily(
  db: Database,
  options: { limit: number; now?: () => number },
) {
  const { limit, now = Date.now } = options;
  db.run(`CREATE TABLE IF NOT EXISTS spending (
    day TEXT PRIMARY KEY,
    tokens INTEGER NOT NULL
  ) STRICT`);
  const today = () =>
    new Date(now()).toISOString().slice(0, 10);
  const spent = () =>
    db
      .query<{ tokens: number }, [string]>(
        "SELECT tokens FROM spending WHERE day = ?",
      )
      .get(today())?.tokens ?? 0;

  return {
    spent,
    /** The runs that have already begun can finish */
    canStart: () => spent() < limit,
    /** Notes down what each call weighs */
    model(model: Model): Model {
      return {
        name: model.name,
        async complete(request, signal) {
          const response = await model.complete(
            request,
            signal,
          );
          db.query(
            `INSERT INTO spending (day, tokens) VALUES (?, ?)
             ON CONFLICT (day) DO UPDATE
             SET tokens = tokens + excluded.tokens`,
          ).run(
            today(),
            Math.ceil(weight(response.usage)),
          );
          return response;
        },
      };
    },
  };
}
