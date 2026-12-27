import { Glob } from "bun";

export interface Param {
  about: string;
  allowed?: string[];
  pattern?: string;
}
export interface Step {
  name: string;
  do: string[];
  verify?: string[];
  undo?: string[];
  retries?: number;
}
export interface Runbook {
  name: string;
  when: string;
  params: Record<string, Param>;
  steps: Step[];
}

/** What is wrong with a runbook. It is checked on loading */
export function mistakes(book: Runbook): string[] {
  const found: string[] = [];
  const known = new Set(Object.keys(book.params ?? {}));
  for (const [name, param] of Object.entries(
    book.params ?? {},
  )) {
    if (!param.allowed && !param.pattern) {
      found.push(`${name}: needs "allowed" or "pattern"`);
    }
  }
  if (!book.steps?.length)
    found.push("there are no steps");
  for (const [i, step] of (book.steps ?? []).entries()) {
    const isLast = i === book.steps.length - 1;
    const commands = [
      step.do,
      step.verify,
      step.undo,
    ].filter(Boolean);
    for (const command of commands as string[][]) {
      if (
        !Array.isArray(command) ||
        command.length === 0
      ) {
        found.push(
          `${step.name}: a command must be a list`,
        );
        continue;
      }
      for (const word of command) {
        const name = String(word).match(/\{(\w+)\}/)?.[1];
        if (name && !known.has(name)) {
          found.push(
            `${step.name}: {${name}} does not exist`,
          );
        }
      }
    }
    // In the middle, we need a way back or, at least, to know
    if (!isLast && !step.undo && !step.verify) {
      found.push(
        `${step.name}: no "undo", and no "verify"`,
      );
    }
  }
  return found;
}

export async function loadRunbooks(folder: string) {
  const books = new Map<string, Runbook>();
  for await (const file of new Glob("*.yaml").scan(
    folder,
  )) {
    const text = await Bun.file(
      `${folder}/${file}`,
    ).text();
    const book = Bun.YAML.parse(text) as Runbook;
    const found = mistakes(book);
    if (found.length > 0) {
      throw new Error(`${file}: ${found.join("; ")}`);
    }
    books.set(book.name, book);
  }
  return books;
}

export type Values = Record<string, string>;

/** Puts the values in their place, if all of them are valid */
export function fill(
  book: Runbook,
  values: Values,
): Step[] {
  for (const [
    name,
    { allowed, pattern },
  ] of Object.entries(book.params ?? {})) {
    const value = values[name];
    if (value === undefined)
      throw new Error(`${name} is missing`);
    const isValid = allowed
      ? allowed.includes(value)
      : new RegExp(`^(?:${pattern})$`).test(value);
    if (!isValid)
      throw new Error(`${name} cannot be "${value}"`);
  }
  const extra = Object.keys(values).find(
    (n) => !book.params?.[n],
  );
  if (extra)
    throw new Error(`${extra} is not a parameter`);
  const put = (command?: string[]) =>
    command?.map((word) =>
      String(word).replace(
        /\{(\w+)\}/g,
        (_, n: string) => values[n]!,
      ),
    );
  return book.steps.map((step) => ({
    ...step,
    do: put(step.do)!,
    verify: put(step.verify),
    undo: put(step.undo),
  }));
}
