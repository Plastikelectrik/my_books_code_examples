function double(value: number): number {
  return value * 2;
}

// @ts-expect-error: we pass a string on purpose
const result = double("21");
console.log(result, typeof result);
