import type { Change } from "./plan";

/** From the least to the most severe */
export type Verdict = "free" | "ask" | "forbidden";

export interface Ruling {
  address: string;
  verdict: Verdict;
  why: string;
}
type Rule = (
  change: Change,
) => Omit<Ruling, "address"> | null;

/** Resources with a memory. Losing them is losing data */
const KEEPS_DATA = new RegExp(
  "database|db_|_db|rds|sql|bucket|volume|disk|dynamo|redis" +
    "|kms|vault|dns_zone|route53_zone",
);

const isLoss = (c: Change) =>
  c.action === "delete" || c.action === "replace";

const losesData: Rule = (c) =>
  isLoss(c) && KEEPS_DATA.test(`${c.type} ${c.address}`)
    ? {
        verdict: "forbidden",
        why:
          c.action === "replace"
            ? `destroyed and recreated: ${c.forcedBy.join()}`
            : "destroyed, with its data",
      }
    : null;

const opensTheDoor: Rule = (c) => {
  const open = c.attributes.find(
    (a) =>
      /(cidr|source_ranges|ingress)/.test(a.path) &&
      /"(0\.0\.0\.0|::)\/0"/.test(a.after),
  );
  return open
    ? {
        verdict: "ask",
        why: `opens ${open.path} to everybody`,
      }
    : null;
};

/** "Action": "*", also inside a text with escaped quotes */
const ALL = /\\?"(Action|Resource)s?\\?":\s*\[?\\?"\*/i;
const grantsAll: Rule = (c) => {
  const isPermission = /(iam|policy|role)/.test(c.type);
  const all = c.attributes.find((a) => ALL.test(a.after));
  return isPermission && all
    ? {
        verdict: "ask",
        why: `gives every permission in ${all.path}`,
      }
    : null;
};

const destroys: Rule = (c) =>
  isLoss(c)
    ? { verdict: "ask", why: `action: ${c.action}` }
    : null;

/** The first one that answers wins */
export const RULES: Rule[] = [
  losesData,
  opensTheDoor,
  grantsAll,
  destroys,
];
const MANY = 25;

export function judge(changes: Change[]): {
  verdict: Verdict;
  rulings: Ruling[];
} {
  const rulings = changes.map((change): Ruling => {
    for (const rule of RULES) {
      const answer = rule(change);
      if (answer)
        return { address: change.address, ...answer };
    }
    const why = `action: ${change.action}`;
    return {
      address: change.address,
      verdict: "free",
      why,
    };
  });
  const has = (v: Verdict) =>
    rulings.some((r) => r.verdict === v);
  const isMany = changes.length > MANY;
  return {
    verdict: has("forbidden")
      ? "forbidden"
      : has("ask") || isMany
        ? "ask"
        : "free",
    rulings,
  };
}
