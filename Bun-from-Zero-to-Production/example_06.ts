import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  args: Bun.argv.slice(2),
  allowPositionals: true,
  options: {
    priority: {
      type: "string",
      short: "p",
      default: "normal",
    },
    tag: { type: "string", multiple: true, default: [] },
    done: { type: "boolean", default: false },
  },
});

console.log(positionals);
console.log(values.priority, values.tag, values.done);
