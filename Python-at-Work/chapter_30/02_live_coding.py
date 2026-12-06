from collections import Counter

def top_customers(orders: list[dict], n: int) -> list[tuple]:
    """Return the n customers with the highest total spend."""
    if n <= 0:
        return []
    totals = Counter()
    for order in orders:
        totals[order["customer"]] += order["amount"]
    return totals.most_common(n)

orders = [{"customer": "Acme", "amount": 120.0},
          {"customer": "Bolt", "amount": 300.0},
          {"customer": "Acme", "amount": 250.0}]
print(top_customers(orders, 1))
print(top_customers([], 3))
