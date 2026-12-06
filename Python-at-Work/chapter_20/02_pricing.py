# pricing.py
def discount_rate(total: float, is_priority: bool) -> float:
    """Return the discount rate for an order."""
    if total < 50:
        return 0.0
    if total >= 1000:
        return 0.15
    if total >= 500 or is_priority:
        return 0.05
    return 0.0
