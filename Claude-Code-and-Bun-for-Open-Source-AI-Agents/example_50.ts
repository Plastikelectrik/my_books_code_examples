import {
  type Rule,
  allow,
  ask,
  decide,
  deny,
  denyInput,
} from "./caretaker/src/safety/policy";

const REPAIR: Rule[] = [
  denyInput(
    "edit_file",
    "path",
    /^(\.github|LICENSE|.*lock)/,
    "this file is changed only by a person",
  ),
  allow("list_files", "search", "read_file"),
  allow("edit_file", "create_file", "run_tests"),
  ask(
    "it is published in the name of the project",
    "comment",
  ),
  deny("closing is decided by a person", "close_issue"),
];

const call = (name: string, input = {}) => ({
  type: "tool_use" as const,
  id: "1",
  name,
  input,
});
for (const example of [
  call("read_file", { path: "src/a.ts" }),
  call("edit_file", { path: "src/a.ts" }),
  call("edit_file", { path: ".github/workflows/ci.yml" }),
  call("comment", { text: "Thanks!" }),
  call("close_issue"),
  call("delete_branch"),
]) {
  const result = decide(REPAIR, example, {
    tainted: false,
  });
  const why =
    "reason" in result ? `: ${result.reason}` : "";
  console.log(
    `${example.name.padEnd(13)} ${result.action}${why}`,
  );
}
