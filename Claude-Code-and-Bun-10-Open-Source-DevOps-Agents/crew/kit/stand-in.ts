#!/usr/bin/env bun
/**
 * Use: STAND_IN=folder bun kit/stand-in.ts --print ...
 * Reads folder/answers.json, a list. Each call takes the next
 * one, and writes what it received in folder/calls.jsonl
 */
import {
  appendFileSync,
  existsSync,
  readFileSync,
} from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

export interface Prepared {
  /** What goes in structured_output */
  value?: unknown;
  /** Ends with an error and this message */
  error?: string;
  /** A command that it runs first, as if it used a tool */
  run?: string;
  usd?: number;
}
export interface Call {
  task: string;
  cwd: string;
  env: string[];
  options: Record<string, unknown>;
}

if (import.meta.main) {
  const text = { type: "string" } as const;
  const flag = { type: "boolean" } as const;
  // Strict: an unknown option is an error, as in the original
  const { values } = parseArgs({
    options: {
      print: flag,
      "output-format": text,
      "json-schema": text,
      "append-system-prompt": text,
      tools: text,
      allowedTools: text,
      "mcp-config": text,
      "permission-mode": text,
      "max-turns": text,
      "max-budget-usd": text,
      model: text,
      "strict-mcp-config": flag,
      "no-session-persistence": flag,
      folder: text, // ours: where the answers are
    },
  });
  const folder = values.folder ?? ".";
  const log = join(folder, "calls.jsonl");
  const before = existsSync(log)
    ? readFileSync(log, "utf8").trim().split("\n").length
    : 0;
  const call: Call = {
    task: await Bun.stdin.text(),
    cwd: process.cwd(),
    env: Object.keys(process.env).sort(),
    options: values,
  };
  appendFileSync(log, `${JSON.stringify(call)}\n`);

  const answers = (await Bun.file(
    join(folder, "answers.json"),
  ).json()) as Prepared[];
  const answer = answers[before] ?? {
    error: "No more answers",
  };
  if (answer.run) {
    Bun.spawnSync(["bash", "-c", answer.run]);
  }
  console.log(
    JSON.stringify({
      type: "result",
      subtype: "success", // also with an error, as in reality
      is_error: answer.error !== undefined,
      result: answer.error ?? "Done",
      structured_output: answer.value,
      total_cost_usd: answer.usd ?? 0.01,
      num_turns: 1,
    }),
  );
  process.exit(answer.error === undefined ? 0 : 1);
}
