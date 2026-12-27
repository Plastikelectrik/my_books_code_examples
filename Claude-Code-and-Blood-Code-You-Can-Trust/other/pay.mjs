import * as fc from "fast-check";

// The fast one, with an error: 48 instead of 40
const pay = (hours, rate) => {
  const normal = Math.min(hours, 48);
  const many = Math.max(hours - 48, 0);
  return normal * rate + many * rate * 2;
};

// The silly one: hour by hour
const slow = (hours, rate) => {
  let sum = 0;
  for (let h = 1; h <= hours; h++)
    sum += h <= 40 ? rate : h <= 48 ? rate * 1.5 : rate * 2;
  return sum;
};

const property = fc.property(
  fc.nat(168), fc.nat(50),
  (h, half) => pay(h, half * 2) === slow(h, half * 2),
);
try {
  await fc.assert(property, { seed: 1 });
} catch (e) {
  console.log(e.message.split("\n").slice(0, 2).join("\n"));
}
