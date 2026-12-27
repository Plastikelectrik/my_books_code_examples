const hash = await Bun.password.hash(
  "correct horse battery",
);
console.log(hash.split("$").slice(0, 4));

const same = await Bun.password.hash(
  "correct horse battery",
);
console.log("same password, same hash?", hash === same);

const verify = Bun.password.verify;
console.log(await verify("correct horse battery", hash));
console.log(await verify("wrong guess", hash));
