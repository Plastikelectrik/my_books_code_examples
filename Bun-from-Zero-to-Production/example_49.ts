import { $ } from "bun";

try {
  await $`ls missing-folder`.quiet();
} catch (error) {
  if (error instanceof $.ShellError) {
    console.log("exit code:", error.exitCode);
    console.log(
      "message:",
      error.stderr.toString().trim(),
    );
  }
}

// When failure is a normal answer, turn the exception off
const result = await $`grep missing-word notes/one.txt`
  .nothrow()
  .quiet();
console.log("found:", result.exitCode === 0);
