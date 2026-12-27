type Order = { id: number; items: string[] }

export async function save(order: Order) {
  await Bun.write(`${order.id}.json`, JSON.stringify(order))
}

export function process(orders: Order[]) {
  for (const order of orders) {
    save(order);
  }
  if (orders.length = 0) return "nothing to do";
  return `saved ${orders.lenght} orders`;
}
