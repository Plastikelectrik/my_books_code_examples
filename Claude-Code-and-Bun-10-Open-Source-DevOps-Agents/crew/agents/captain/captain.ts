import type { Outcome } from "../../kit/cli";
import type { Engine } from "../../kit/engine";
import type { Gate } from "../../kit/gate";
import { must } from "../../kit/run";
import { CHECKS, type Rule } from "./checklist";
import {
  commitsSince,
  lastTag,
  nextVersion,
} from "./commits";
import { render, writeNotes } from "./notes";

interface Release {
  /** The exact commit. "HEAD" would move while we wait */
  commit: string;
  tag: string;
  notes: string;
}

export async function prepare(
  engine: Engine,
  gate: Gate,
  cwd: string,
  options: { now?: Date; checks?: Rule[] } = {},
): Promise<Outcome> {
  const { now = new Date(), checks = CHECKS } = options;
  const last = await lastTag(cwd);
  const commits = await commitsSince(cwd, last);
  const version = nextVersion(last, commits);
  if (!version) {
    return {
      ok: true,
      text: "There is nothing to release.",
    };
  }

  const results = [];
  for (const check of checks) {
    results.push(await check({ cwd, commits, now }));
  }
  const list = results
    .map(
      (r) =>
        `- [${r.ok ? "x" : " "}] ${r.name}: ${r.detail}`,
    )
    .join("\n");
  if (results.some((r) => !r.ok)) {
    // Without a go, we do not even pay for the notes
    const text = `## v${version}: NO GO\n\n${list}`;
    return {
      ok: false,
      text,
      data: { version, results },
    };
  }

  const { notes, faults } = await writeNotes(
    engine,
    commits,
  );
  const text = render(`v${version}`, notes);
  const commit = (
    await must(["git", "rev-parse", "HEAD"], { cwd })
  ).trim();
  const release: Release = {
    commit,
    tag: `v${version}`,
    notes: text,
  };
  const doubts = faults.map((f) => `- ${f}`).join("\n");
  const summary = [
    text,
    `### Checklist\n\n${list}`,
    ...(doubts ? [`**Check by hand:**\n${doubts}`] : []),
  ].join("\n\n");
  const { id } = gate.propose(
    "release",
    summary,
    release,
  );
  return {
    ok: false, // it is waiting for somebody
    text: `${summary}\n\nTo publish it: captain publish ${id}`,
    data: { id, version, faults },
  };
}

/** After the approval. It does exactly what was approved */
export async function publish(
  gate: Gate,
  cwd: string,
  id: string,
) {
  const { commit, tag, notes } = gate.spend(
    id,
  ) as Release;
  const git = (...args: string[]) =>
    must(["git", ...args], { cwd });
  const existing = await git("tag", "--list", tag);
  if (existing.trim())
    throw new Error(`${tag} already exists`);
  await git(
    "tag",
    "--annotate",
    tag,
    "--message",
    notes,
    commit,
  );
  await git(
    "push",
    "--quiet",
    "origin",
    `refs/tags/${tag}`,
  );
  return `${tag} published, on ${commit.slice(0, 7)}`;
}
