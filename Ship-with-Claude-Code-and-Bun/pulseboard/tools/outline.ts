/** Usage: bun tools/outline.ts FILE_OR_PATTERN... */
import { Glob } from "bun";

const DECLARATION = [
  /^(export |async |function |class |interface |type )/,
  /^const \w+ = (async )?\(/,
  // The methods of an object that a function returns
  /^ {4}(async )?\w+\(.*(\{|\()$/,
];

for (const pattern of Bun.argv.slice(2)) {
  for await (const path of new Glob(pattern).scan()) {
    const lines = (await Bun.file(path).text()).split(
      "\n",
    );
    console.log(`${path} (${lines.length} lines)`);
    for (const [i, line] of lines.entries()) {
      if (!DECLARATION.some((d) => d.test(line)))
        continue;
      const text = line
        .replace(/\s*[{(]$/, "")
        .slice(0, 52);
      console.log(
        `${String(i + 1).padStart(5)}  ${text}`,
      );
    }
  }
}
