# money.py
"""Helpers for formatting and rounding money."""
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")

def to_cents(amount) -> Decimal:
    """Round any amount half up to the cent."""
    return Decimal(str(amount)).quantize(CENT, ROUND_HALF_UP)

def format_money(amount, symbol: str = "$") -> str:
    """Format an amount like $1,234.50."""
    return f"{symbol}{to_cents(amount):,.2f}"
