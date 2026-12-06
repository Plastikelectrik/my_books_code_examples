def line_total(qty: int, price: float) -> float:
    return qty * price

def order_total(lines: list[tuple[int, float]]) -> float:
    return sum(line_total(q, p) for q, p in lines)

def format_money(amount: float) -> str:
    return f"${amount:,.2f}"

lines = [(12, 8.50), (300, 0.04), (45, 1.15)]
print(format_money(order_total(lines)))
