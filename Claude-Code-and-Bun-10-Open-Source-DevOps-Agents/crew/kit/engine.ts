import type { From, Shape } from "./shape";

export interface Ask<S extends Shape> {
  /** Who it is and how it must behave. Written by us */
  role: string;
  /** The facts and the question */
  task: string;
  shape: S;
  /** The folder where it works. Only with tools */
  cwd?: string;
  /** Built-in tools, like "Read" or "Edit". None by default */
  tools?: string[];
  /** Tools of ours, offered by an MCP server */
  mcp?: { config: object; tools: string[] };
  turns?: number;
  usd?: number;
}

export interface Reply<T> {
  value: T;
  usd: number;
  turns: number;
  ms: number;
}

export interface Engine {
  name: string;
  ask<const S extends Shape>(
    job: Ask<S>,
  ): Promise<Reply<From<S>>>;
}

/** The engine could not answer. Trying later may help */
export class EngineError extends Error {}
