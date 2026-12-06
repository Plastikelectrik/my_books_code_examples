def total_weight(weights: list[float]) -> float:
    return sum(weights)

def stock_report(stock: dict[str, int]) -> list[str]:
    return [f"{k}: {v}" for k, v in stock.items()]

def find_customer(customer_id: str) -> dict | None:
    return None   # not found
