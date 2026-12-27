const { satisfies, order } = Bun.semver;

console.log(satisfies("4.9.1", "^4.2.0"));
console.log(satisfies("5.0.0", "^4.2.0"));
console.log(satisfies("4.3.0", "~4.2.0"));

// Zero is special: ^0.4.0 does not accept 0.5.0
console.log(satisfies("0.5.0", "^0.4.0"));

console.log(["1.10.0", "1.9.0", "1.2.0"].sort(order));
