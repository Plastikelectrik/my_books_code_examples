import { $ } from "bun";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  type Workspace,
  openWorkspace,
} from "./workspace";

export interface Checkout {
  space: Workspace;
  /** The changes, including the new files */
  diff(): Promise<string>;
  remove(): Promise<void>;
}

export async function checkout(
  repository: string,
  revision = "HEAD",
): Promise<Checkout> {
  const folder = await mkdtemp(
    join(tmpdir(), "caretaker-"),
  );
  // Without hooks: they are programs of the repository
  const git = ["-c", "core.hooksPath=/dev/null"];
  const from = [repository, folder];
  await $`git ${git} clone -q --no-hardlinks ${from}`.quiet();
  await $`git ${git} checkout -q --detach ${revision}`
    .cwd(folder)
    .quiet();

  return {
    space: openWorkspace(folder),
    async diff() {
      await $`git ${git} add -A`.cwd(folder).quiet();
      return $`git ${git} diff --cached --no-ext-diff`
        .cwd(folder)
        .text();
    },
    remove: () =>
      rm(folder, { recursive: true, force: true }),
  };
}
