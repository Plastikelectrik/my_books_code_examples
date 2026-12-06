# invoice_v2.py
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")
VAT_RATE = Decimal("0.21")

def to_cents(amount: Decimal) -> Decimal:
    """Round an amount half up to the cent."""
    return amount.quantize(CENT, ROUND_HALF_UP)

def net_total(lines) -> Decimal:
    """Sum quantity x unit price over all lines."""
    return sum((qty * price for _, qty, price in lines),
               Decimal("0"))

def vat_for(net: Decimal,
            rate: Decimal = VAT_RATE) -> Decimal:
    return to_cents(net * rate)

def print_invoice(lines) -> None:
    net = net_total(lines)
    vat = vat_for(net)
    for name, qty, price in lines:
        print(f"{name:<16}{qty:>5} x {price:>6}")
    print(f"{'Net total:':<16}{net:>14}")
    print(f"{'VAT:':<16}{vat:>14}")
    print(f"{'Total due:':<16}{net + vat:>14}")

lines = [
    ("Pallet wrap", 12, Decimal("8.50")),
    ("Shipping labels", 300, Decimal("0.04")),
    ("Corner boards", 45, Decimal("1.15")),
]
print_invoice(lines)
