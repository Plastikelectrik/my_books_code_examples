from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")

price = Decimal("2.675")
print(price.quantize(CENT, rounding=ROUND_HALF_UP))

vat = Decimal("19.99") * Decimal("0.21")
print(vat)
print(vat.quantize(CENT, rounding=ROUND_HALF_UP))
