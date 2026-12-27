// A bcrypt hash, as an older application would store it
const stored = await Bun.password.hash(
  "correct password",
  {
    algorithm: "bcrypt",
    cost: 4, // very low: only so that the example is quick
  },
);

async function login(password: string, hash: string) {
  if (!(await Bun.password.verify(password, hash))) {
    return { ok: false as const };
  }
  const isOld = hash.startsWith("$2");
  return {
    ok: true as const,
    // Save this value if it exists
    newHash: isOld
      ? await Bun.password.hash(password)
      : null,
  };
}

console.log("format:", stored.slice(0, 7));
const result = await login("correct password", stored);
if (result.ok)
  console.log("renewed:", result.newHash?.slice(0, 9));
