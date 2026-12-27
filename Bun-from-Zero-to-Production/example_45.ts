const config = Bun.YAML.parse(`
name: taskforge
limits:
  - tasks: 500
  - users: 20
`);
console.log(JSON.stringify(config));

const toml = Bun.TOML.parse(
  'port = 3000\nhost = "local"',
);
console.log(toml);

const jsonl = '{"id":1}\n{"id":2}\n';
console.log(Bun.JSONL.parse(jsonl));

console.log(Bun.markdown.html("Hello **reader**").trim());
