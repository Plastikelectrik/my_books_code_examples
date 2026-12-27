export interface Checked {
  /** The text, with the dangerous parts neutralized */
  text: string;
  /** If there is any, it must not be published */
  problems: string[];
}

const SECRETS: [string, RegExp][] = [
  ["a private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["a GitHub token", /\bgh[pousr]_[A-Za-z0-9]{30,}\b/],
  ["a model key", /\bsk-[A-Za-z0-9_-]{20,}/],
  ["an AWS key", /\bAKIA[0-9A-Z]{16}\b/],
];

/** Finds long texts that look random */
function looksRandom(word: string): boolean {
  if (word.length < 32 || !/\d/.test(word)) return false;
  const counts = new Map<string, number>();
  for (const c of word)
    counts.set(c, (counts.get(c) ?? 0) + 1);
  let entropy = 0;
  for (const n of counts.values()) {
    const p = n / word.length;
    entropy -= p * Math.log2(p);
  }
  return entropy > 4.2;
}

export function checkOutgoing(
  text: string,
  options: { hosts: string[]; known?: string[] },
): Checked {
  const problems: string[] = [];
  for (const [name, pattern] of SECRETS) {
    if (pattern.test(text))
      problems.push(`contains ${name}`);
  }
  for (const secret of options.known ?? []) {
    if (secret.length >= 8 && text.includes(secret)) {
      problems.push("contains a secret of this server");
    }
  }
  for (const word of text.match(
    /[A-Za-z0-9+/_=-]{32,}/g,
  ) ?? []) {
    if (looksRandom(word))
      problems.push("contains a possible key");
  }

  // Links only to known places. The others remain as text
  const isKnown = (url: string) => {
    if (!URL.canParse(url)) return false;
    const { protocol, hostname, search } = new URL(url);
    return (
      protocol === "https:" &&
      options.hosts.includes(hostname) &&
      search.length < 100
    );
  };
  const clean = text
    // Images are loaded without anybody pressing them
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "[image: $1]")
    .replace(
      /<[^>]+>/g,
      (tag) => `\`${tag.replace(/`/g, "")}\``,
    )
    .replace(/https?:\/\/[^\s)>\]`]+/g, (url) =>
      isKnown(url) ? url : "[link removed]",
    )
    // "@name" would send a notification to that person
    .replace(/(^|[^\w`])@([\w-]+)/g, "$1`@$2`");

  return {
    text: clean,
    problems: [...new Set(problems)],
  };
}
