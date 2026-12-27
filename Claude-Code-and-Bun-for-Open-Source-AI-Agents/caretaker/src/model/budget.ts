import {
  type Model,
  NO_USAGE,
  type Usage,
  addUsage,
} from "./types";

export class OverBudget extends Error {}

export interface BudgetedModel extends Model {
  spent(): Usage;
}

/** Tokens, as they weigh in the bill. Adjust to your prices */
export const weight = (u: Usage) =>
  u.input +
  u.cacheWrite * 1.25 +
  u.cacheRead * 0.1 +
  u.output * 5;

/** Stops all those who share it when the limit is reached */
export function withBudget(
  model: Model,
  limit: number,
): BudgetedModel {
  let spent = NO_USAGE;
  return {
    name: model.name,
    spent: () => spent,
    async complete(request, signal) {
      if (weight(spent) >= limit) {
        throw new OverBudget(
          `The budget of ${limit} is spent`,
        );
      }
      const response = await model.complete(
        request,
        signal,
      );
      spent = addUsage(spent, response.usage);
      return response;
    },
  };
}
