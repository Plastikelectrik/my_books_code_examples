interface Page {
  visits: number;
  errors: number;
  totalMs: number;
}

export function report(log: string): string {
  const pages = new Map<string, Page>();
  for (const line of log.split("\n")) {
    const [, path, status, ms] = line.split(" ");
    if (!path || !status || !ms) continue; // not a visit
    const page = pages.get(path) ?? {
      visits: 0,
      errors: 0,
      totalMs: 0,
    };
    page.visits++;
    if (Number(status) >= 500) page.errors++;
    page.totalMs += Number(ms);
    pages.set(path, page);
  }
  return [...pages]
    .sort(([, a], [, b]) => b.visits - a.visits)
    .map(([path, { visits, errors, totalMs }]) => {
      const average = Math.round(totalMs / visits);
      return `${path} ${visits} ${errors} ${average}`;
    })
    .join("\n");
}

console.log(
  report(`GET / 200 12
GET /about 200 8
GET / 500 40
strange line
GET / 200 11`),
);
