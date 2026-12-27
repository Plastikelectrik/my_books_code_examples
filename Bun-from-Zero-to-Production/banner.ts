import help from "./help.txt" with { type: "text" };

const [command] = Bun.argv.slice(2);
if (!command) {
  console.log(help.trim());
}
