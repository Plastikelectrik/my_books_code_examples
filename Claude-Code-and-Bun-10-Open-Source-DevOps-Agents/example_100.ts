import { worth } from "./crew/tools/worth";

const detective = {
  right: 0.6,
  silent: 0.35,
  wrong: 0.05,
  usdEach: 0.03,
  byHand: 20,
  toCheck: 2,
  damage: 15,
  perMonth: 60,
  usdHour: 60,
};
// The same model, but it never says "I do not know"
const loud = {
  ...detective,
  right: 0.8,
  silent: 0,
  wrong: 0.2,
};
// The same loud one, where the mistakes are expensive
const guard = { ...loud, damage: 240 };

for (const [name, e] of Object.entries({
  detective,
  loud,
  guard,
})) {
  const { hours, usd, limit } = worth(e);
  console.log(
    name.padEnd(10),
    `${hours.toFixed(1)} h`.padStart(8),
    `$${usd.toFixed(0)}`.padStart(7),
    ` may be wrong up to ${Math.round(limit * 100)}%`,
  );
}
