export interface Chunk {
  /** For example "Installation > Windows" */
  title: string;
  text: string;
}

/** Divides by headings, and long parts by paragraphs */
export function divide(
  markdown: string,
  max = 1500,
): Chunk[] {
  const chunks: Chunk[] = [];
  const path: string[] = [];
  let lines: string[] = [];
  let inCode = false;

  function close() {
    const title = path.filter(Boolean).join(" > ");
    let part = "";
    for (const paragraph of lines
      .join("\n")
      .split(/\n{2,}/)) {
      if (part && part.length + paragraph.length > max) {
        chunks.push({ title, text: part.trim() });
        part = "";
      }
      part += `${paragraph}\n\n`;
    }
    if (part.trim())
      chunks.push({ title, text: part.trim() });
    lines = [];
  }

  for (const line of markdown.split("\n")) {
    if (line.startsWith("```")) inCode = !inCode;
    // In code, "# text" is a comment and not a heading
    const heading = inCode
      ? null
      : line.match(/^(#{1,4}) (.+)/);
    if (!heading) {
      lines.push(line);
      continue;
    }
    close();
    const level = heading[1]!.length;
    path.length = level - 1;
    path[level - 1] = heading[2]!.trim();
  }
  close();
  return chunks;
}
