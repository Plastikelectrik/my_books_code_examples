import {
  afterEach,
  expect,
  setSystemTime,
  test,
} from "bun:test";

const DAY = 24 * 60 * 60 * 1000;

function createTrial() {
  const endsAt = Date.now() + 14 * DAY;
  return { isActive: () => Date.now() < endsAt };
}

afterEach(() => {
  setSystemTime(); // back to the real clock
});

test("the trial lasts exactly fourteen days", () => {
  const start = new Date("2027-02-20T10:00:00Z");
  setSystemTime(start);
  const trial = createTrial();

  setSystemTime(start.getTime() + 14 * DAY - 1);
  expect(trial.isActive()).toBe(true);

  setSystemTime(start.getTime() + 14 * DAY);
  expect(trial.isActive()).toBe(false);
});
