def line_total(qty: int, price: float) -> float:
    if qty < 0:
        raise ValueError(f"qty must be >= 0, got {qty}")
    if price < 0:
        raise ValueError(f"price must be >= 0, got {price}")
    return qty * price

print(line_total(3, 2.5))
