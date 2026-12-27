export interface Economy {
  /** From the scoreboard, as proportions that add up to 1 */
  right: number;
  silent: number;
  wrong: number;
  usdEach: number;
  /** Measured with a clock, in minutes */
  byHand: number;
  toCheck: number;
  /** What a false answer costs, until it is discovered */
  damage: number;
  perMonth: number;
  /** What an hour of your team costs */
  usdHour: number;
}

export function worth(e: Economy) {
  // Silent: somebody does it by hand, after having looked
  const minutes =
    e.right * (e.byHand - e.toCheck) -
    e.silent * e.toCheck -
    e.wrong * (e.toCheck + e.damage);
  const hours = (minutes * e.perMonth) / 60;
  const usd = hours * e.usdHour - e.usdEach * e.perMonth;
  /** With this proportion of false answers, it is useless */
  const limit =
    (e.right * (e.byHand - e.toCheck) -
      e.silent * e.toCheck) /
    (e.toCheck + e.damage);
  return { hours, usd, limit };
}
