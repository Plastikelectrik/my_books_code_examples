function advice(degrees) {
  if (degrees < 5) return "a thick coat";
  if (degrees < 18) return "a jacket";
  return "a shirt";
}

console.assert(advice(4) === "a thick coat");
console.assert(advice(5) === "a jacket");
console.log(advice(25));
