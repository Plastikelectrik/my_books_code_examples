from decimal import Decimal

quantity: int = 12
rate: float = 0.21
name: str = "Leeds"
active: bool = True

def line_total(qty: int, price: Decimal) -> Decimal:
    return qty * price

def log_message(text: str) -> None:
    print(text)
