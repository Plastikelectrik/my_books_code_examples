export function report(log: string) {
  const r: any = {};
  for (const l of log.split("\n")) {
    const p = l.split(" ");
    if (p.length < 4) continue;
    if (!r[p[1]!]) r[p[1]!] = { n: 0, e: 0 };
    r[p[1]!].n++;
    if (Number(p[2]) >= 500) r[p[1]!].e++;
  }
  return Object.keys(r)
    .sort((a, b) => r[b].n - r[a].n)
    .map((k) => `${k} ${r[k].n} ${r[k].e}`)
    .join("\n");
}
