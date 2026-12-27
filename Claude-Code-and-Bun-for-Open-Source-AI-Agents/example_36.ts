import { divide } from "./caretaker/src/memory/chunks";

const manual = `# Installation

You need version 3 or later.

## Windows

Execute the installer and restart.

\`\`\`sh
# this is not a heading
setup --quiet
\`\`\`

## Linux

Use the package of your distribution.

# Configuration

The file is config.toml.`;

for (const { title, text } of divide(manual)) {
  const [first] = text.split("\n");
  console.log(`[${title}]\n   ${first} (${text.length})`);
}
