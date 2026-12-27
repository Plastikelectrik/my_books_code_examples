import { existsSync, realpathSync } from "node:fs";
import {
  dirname,
  join,
  relative,
  resolve,
  sep,
} from "node:path";
import { ToolError } from "../agent/tool";

const HIDDEN =
  /(^|\/)(\.git|node_modules|\.env[^/]*)(\/|$)/;

export interface Workspace {
  root: string;
  /** The real path, or a ToolError if it is outside */
  path(relativePath: string): string;
}

/** Refuses what no system would accept as a path */
export function checkPath(wanted: string): void {
  const isLong = wanted
    .split("/")
    .some((part) => Buffer.byteLength(part) > 255);
  const isValid = !wanted.includes("\0") && !isLong;
  if (!isValid || wanted.length > 1000) {
    throw new ToolError("the path is not valid");
  }
}

export function openWorkspace(folder: string): Workspace {
  const root = realpathSync(folder);

  return {
    root,
    path(wanted) {
      checkPath(wanted);
      const full = resolve(root, wanted);
      // Follow the links of the part that already exists
      let existing = full;
      while (!existsSync(existing))
        existing = dirname(existing);
      const real = join(
        realpathSync(existing),
        relative(existing, full),
      );
      if (real !== root && !real.startsWith(root + sep)) {
        throw new ToolError(
          `${wanted}: is outside the project`,
        );
      }
      const inside = relative(root, real);
      if (HIDDEN.test(inside)) {
        throw new ToolError(
          `${wanted}: is not available`,
        );
      }
      return real;
    },
  };
}
