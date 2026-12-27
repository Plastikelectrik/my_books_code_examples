const proc = Bun.spawn(
  ["bun", "-e", "console.log('hi!')"],
  {
    stdout: "pipe",
    stderr: "pipe",
  },
);

const [output, errors, exitCode] = await Promise.all([
  proc.stdout.text(),
  proc.stderr.text(),
  proc.exited,
]);

console.log({ output: output.trim(), errors, exitCode });
