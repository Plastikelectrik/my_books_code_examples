interface Chore {
  name: string;
  perMonth: number;
  minutes: number; // reading, not doing
  checkMinutes: number; // verifying the answer
  wrong: number; // how often we expect a bad answer
  damage: number; // minutes lost if nobody notices
}

const chores: Chore[] = [
  {
    name: "explain a red pipeline",
    perMonth: 60,
    minutes: 20,
    checkMinutes: 2,
    wrong: 0.2,
    damage: 15,
  },
  {
    name: "review a Terraform plan",
    perMonth: 40,
    minutes: 15,
    checkMinutes: 5,
    wrong: 0.1,
    damage: 240,
  },
  {
    name: "write release notes",
    perMonth: 8,
    minutes: 45,
    checkMinutes: 8,
    wrong: 0.3,
    damage: 10,
  },
  {
    name: "restart things at night",
    perMonth: 10,
    minutes: 10,
    checkMinutes: 0,
    wrong: 0.1,
    damage: 600,
  },
];

const gain = (c: Chore) =>
  c.perMonth *
  (c.minutes - c.checkMinutes - c.wrong * c.damage);

for (const c of chores.sort(
  (a, b) => gain(b) - gain(a),
)) {
  const hours = (gain(c) / 60).toFixed(1).padStart(6);
  console.log(`${hours} h/month  ${c.name}`);
}
