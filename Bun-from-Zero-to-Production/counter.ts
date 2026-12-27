console.log("counter module is loading");

let value = 0;

export function next(): number {
  value += 1;
  return value;
}
