export interface Instruction {
  line: number;
  /** In capitals: "RUN" */
  name: string;
  args: string;
}
export interface Stage {
  image: string;
  name: string | null;
  instructions: Instruction[];
}

export function readDockerfile(text: string): Stage[] {
  const stages: Stage[] = [];
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const start = i;
    let full = "";
    for (; i < lines.length; i++) {
      const line = lines[i]!.trim();
      // Comments may appear in the middle of a long instruction
      if (line.startsWith("#")) {
        if (full) continue;
        break;
      }
      full += ` ${line.replace(/\\$/, "")}`;
      if (!line.endsWith("\\")) break;
    }
    const [, name, args] =
      full.trim().match(/^(\w+)\s+([\s\S]*)$/) ?? [];
    if (!name) continue;
    const instruction = {
      line: start + 1,
      name: name.toUpperCase(),
      args: args!.replace(/\s+/g, " ").trim(),
    };
    if (instruction.name === "FROM") {
      const from = instruction.args.replace(
        /--\S+\s+/g,
        "",
      );
      const [image = "", , alias] = from.split(/\s+/);
      stages.push({
        image,
        name: alias ?? null,
        instructions: [],
      });
    }
    stages.at(-1)?.instructions.push(instruction);
  }
  return stages;
}

/** What others expect from the image */
export interface Contract {
  user: string;
  workdir: string;
  ports: string[];
  env: Record<string, string>;
  volumes: string[];
  entrypoint: string;
  command: string;
}

export function contractOf(stages: Stage[]): Contract {
  const contract: Contract = {
    user: "root",
    workdir: "/",
    ports: [],
    env: {},
    volumes: [],
    entrypoint: "",
    command: "",
  };
  for (const { name, args } of stages.at(-1)
    ?.instructions ?? []) {
    if (name === "USER") contract.user = args;
    if (name === "WORKDIR") contract.workdir = args;
    if (name === "EXPOSE")
      contract.ports.push(...args.split(" "));
    if (name === "VOLUME") contract.volumes.push(args);
    if (name === "ENTRYPOINT") contract.entrypoint = args;
    if (name === "CMD") contract.command = args;
    if (name === "ENV") {
      // ENV A=1 B="two words", and also the old form: ENV A 1
      const pairs = [
        ...args.matchAll(/(\w+)=("[^"]*"|\S*)/g),
      ];
      if (pairs.length === 0) {
        const [key = "", ...value] = args.split(" ");
        contract.env[key] = value.join(" ");
      }
      for (const [, key, value] of pairs) {
        contract.env[key!] = value!.replace(/^"|"$/g, "");
      }
    }
  }
  return contract;
}
