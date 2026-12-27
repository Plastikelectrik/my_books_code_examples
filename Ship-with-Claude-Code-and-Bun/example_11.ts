interface Site {
  name: string;
  visits: number;
}

const sites: Site[] = [
  { name: "blog", visits: 1240 },
  { name: "shop", visits: 87 },
];
for (const { name, visits } of sites) {
  console.log(
    name.padEnd(6),
    visits.toLocaleString("en-US"),
  );
}
