const inFlight = new Map<string, Promise<unknown>>();

function shared<T>(key: string, load: () => Promise<T>) {
  const existing = inFlight.get(key) as
    Promise<T> | undefined;
  if (existing) return existing;

  const promise = load().finally(() =>
    inFlight.delete(key),
  );
  inFlight.set(key, promise);
  return promise;
}

let executions = 0;
const load = async () => {
  executions++;
  await Bun.sleep(20);
  return "result";
};

const answers = await Promise.all(
  Array.from({ length: 100 }, () =>
    shared("report", load),
  ),
);
console.log(
  answers.length,
  "answers,",
  executions,
  "execution",
);
