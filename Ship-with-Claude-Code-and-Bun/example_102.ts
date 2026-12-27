let stock = 1;
const pause = { ms: 0 };

async function buy(): Promise<string> {
  if (stock === 0) return "sold out";
  await Bun.sleep(pause.ms); // here goes the payment
  stock--;
  return "bought";
}

/** The place is taken before the wait, and given back */
async function buySafely(): Promise<string> {
  if (stock === 0) return "sold out";
  stock--;
  try {
    await Bun.sleep(pause.ms);
    return "bought";
  } catch (error) {
    stock++;
    throw error;
  }
}

pause.ms = 5; // exaggerate the moment that we suspect
for (const action of [buy, buySafely]) {
  stock = 1;
  const results = await Promise.all([action(), action()]);
  console.log(`${action.name}: ${results.join(", ")}`);
  console.log(`  stock: ${stock}`);
}
