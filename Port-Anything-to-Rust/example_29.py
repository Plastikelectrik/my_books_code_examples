# Book: Port Anything to Rust — Example 29
def price_with_tax(cents: int, rate_bp: int) -> int:
    """Price in cents including tax (basis points)."""
    if cents < 0:
        raise ValueError("price must not be negative")
    return round(cents * (10_000 + rate_bp) / 10_000)


def page_count(total: int, per_page: int) -> int:
    """Pages needed to show `total` items."""
    if per_page <= 0:
        raise ValueError("per_page must be positive")
    return -(-total // per_page)


def invoice_total(lines: list[list[int]],
                  rate_bp: int) -> int:
    """Sum of quantity x price, taxed per line."""
    total = 0
    for qty, cents in lines:
        total += price_with_tax(qty * cents, rate_bp)
    return total
