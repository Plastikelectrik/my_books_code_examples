export interface Entry {
  on: string;
  run: string[];
  key: string;
  /** Minutes */
  rest?: number;
  then?: string[];
}
export interface Table {
  agents: Record<string, Entry>;
  limits: { atOnce: number; perHour: number };
}
export type Fields = Record<string, string>;

/** Replaces {name}. A field that is missing is an error */
export function fillIn(
  text: string,
  fields: Fields,
): string {
  return text.replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = fields[name];
    if (value === undefined)
      throw new Error(`"${name}" is missing`);
    // A value that begins with "-" would look like an option
    if (value.startsWith("-"))
      throw new Error(`"${name}" is strange`);
    return value;
  });
}

export async function loadTable(
  path: string,
): Promise<Table> {
  const table = Bun.YAML.parse(
    await Bun.file(path).text(),
  ) as Table;
  for (const [name, entry] of Object.entries(
    table.agents,
  )) {
    const { on, run, key } = entry;
    if (!on || !run?.length || !key) {
      throw new Error(
        `${name}: needs "on", "run", and "key"`,
      );
    }
    if (
      entry.then &&
      !entry.then.some((w) => w.includes("{id}"))
    ) {
      throw new Error(`${name}: "then" must use {id}`);
    }
  }
  return table;
}

export interface Wanted {
  agent: string;
  key: string;
  command: string[];
  rest: number;
}

/** The work that an event produces. It may be none */
export function workFor(
  table: Table,
  type: string,
  fields: Fields,
): Wanted[] {
  return Object.entries(table.agents)
    .filter(([, entry]) => entry.on === type)
    .map(([agent, { run, key, rest = 0 }]) => ({
      agent,
      key: `${agent}:${fillIn(key, fields)}`,
      command: run.map((word) => fillIn(word, fields)),
      rest: rest * 60_000,
    }));
}
