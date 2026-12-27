const SPECIAL: Record<string, string> = {
  ...{ ß: "ss", æ: "ae", œ: "oe" },
  ...{ ø: "o", ł: "l", đ: "d", ı: "i" },
};

/** Titles without Latin letters or digits give "" */
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[ßæœøłđı]/g, (letter) => SPECIAL[letter]!)
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

for (const title of [
  "Straße",
  "Łódź",
  "Smørrebrød",
  "日本",
]) {
  console.log(`${title} -> "${slugify(title)}"`);
}
