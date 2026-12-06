from decimal import Decimal, ROUND_HALF_UP

def with_vat(net, rate="0.21"):
    gross = Decimal(net) * (1 + Decimal(rate))
    return gross.quantize(Decimal("0.01"), ROUND_HALF_UP)

print(with_vat("19.99"))
print(with_vat("0.05"))
