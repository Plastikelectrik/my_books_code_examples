import { start } from "../../kit/cli";

/** Use: clock "0 9 * * 1" */
await start("clock", async ({ engine, args }) => {
  const [expression = ""] = args;
  // 1. The facts. If it is not valid, there is no question
  const dates: string[] = [];
  let from = new Date("2027-01-01T00:00:00Z");
  for (let i = 0; i < 3; i++) {
    const next = Bun.cron.parse(expression, from, {
      tz: "UTC",
    });
    if (!next) throw new Error("It never happens");
    dates.push(next.toISOString().slice(0, 16));
    from = next;
  }
  // 2. The question, with a form
  const { value } = await engine.ask({
    role: "You explain schedules in one short sentence.",
    task: `${expression}\nNext dates:\n${dates.join("\n")}`,
    shape: {
      type: "object",
      fields: {
        meaning: { type: "string", max: 120 },
        first: {
          type: "string",
          about: "copy the first date",
        },
      },
    },
  });
  // 3. The check: did it read what we gave it?
  const ok = value.first === dates[0];
  const meaning = ok ? value.meaning : "(not reliable)";
  return { ok, text: `${meaning}\n${dates.join("\n")}` };
});
