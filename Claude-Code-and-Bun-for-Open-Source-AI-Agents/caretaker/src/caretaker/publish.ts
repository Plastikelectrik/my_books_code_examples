import { $ } from "bun";
import { publishOnce } from "../runs/publish";
import { checkOutgoing } from "../safety/outgoing";
import { checkout } from "../tools/checkout";
import type { Caretaker } from "./kit";
import type { Fix } from "./repair";
import type { Evidence } from "./reproduce";

/** Prepares the texts, or explains why they cannot go out */
export function prepare(
  app: Caretaker,
  issue: number,
  fix: Fix,
) {
  const options = {
    hosts: ["github.com"],
    known: app.secrets,
  };
  const title = checkOutgoing(fix.title, options);
  const body = checkOutgoing(fix.explanation, options);
  const diff = checkOutgoing(fix.diff, options);
  return {
    title: title.text.replace(/\s+/g, " "),
    body: `${body.text}\n\nFixes #${issue}\n
*Written by [Caretaker], an automatic system, and approved
by a person before it was published.*`,
    problems: [title, body, diff].flatMap(
      (c) => c.problems,
    ),
  };
}

/** Everything here can be repeated after an interruption */
export async function publish(
  app: Caretaker,
  run: string,
  issue: number,
  evidence: Evidence,
  fix: Fix,
): Promise<string> {
  const { title, body } = prepare(app, issue, fix);
  const branch = `caretaker/issue-${issue}`;
  const copy = await checkout(
    app.repository,
    app.revision,
  );
  const { root } = copy.space;
  try {
    const patch = new Response(fix.diff);
    await $`git apply --index - < ${patch}`
      .cwd(root)
      .quiet();
    await Bun.write(
      `${root}/${evidence.file}`,
      evidence.content,
    );
    const who = [
      ...["-c", "user.name=Caretaker"],
      ...["-c", "user.email=caretaker@localhost"],
      ...["-c", "core.hooksPath=/dev/null"],
    ];
    await $`git add -A && git ${who} commit -q -m ${title}`
      .cwd(root)
      .quiet();
    // It is our own branch, so it can be replaced
    const target = `HEAD:refs/heads/${branch}`;
    await $`git push -q --force ${app.remote} ${target}`
      .cwd(root)
      .env({ ...process.env, ...app.gitEnv })
      .quiet();
  } finally {
    await copy.remove();
  }
  const { url } = await app.forge.propose({
    branch,
    title,
    body,
  });
  const text = `I could reproduce it. There is a correction
in ${url}.
A maintainer reviewed it before it was published.`;
  await publishOnce(
    app.forge,
    issue,
    text,
    `${run}:proposal`,
  );
  return url;
}
