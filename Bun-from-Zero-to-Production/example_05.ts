const [command, ...rest] = Bun.argv.slice(2);

console.log("command:", command);
console.log("rest:", rest);
