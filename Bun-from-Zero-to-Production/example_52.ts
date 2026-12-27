// 1. Send data to the input of a process
const sorter = Bun.spawn(["sort"], {
  stdin: "pipe",
  stdout: "pipe",
});
sorter.stdin.write("pear\napple\nmango\n");
sorter.stdin.end();
console.log((await sorter.stdout.text()).split("\n", 3));

// 2. Stop it if it takes too long
const slow = Bun.spawn(["sleep", "30"], { timeout: 100 });
await slow.exited;
console.log("signal:", slow.signalCode);

// 3. Stop it when you decide
const other = Bun.spawn(["sleep", "30"]);
other.kill();
await other.exited;
console.log("killed:", other.killed);
