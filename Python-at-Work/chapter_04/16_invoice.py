# invoice.py
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")
VAT_RATE = Decimal("0.21")

# (description, quantity, unit price)
line1 = ("Pallet wrap", 12, Decimal("8.50"))
line2 = ("Shipping labels", 300, Decimal("0.04"))
line3 = ("Corner boards", 45, Decimal("1.15"))

net1 = line1[1] * line1[2]
net2 = line2[1] * line2[2]
net3 = line3[1] * line3[2]
net_total = net1 + net2 + net3

vat = (net_total * VAT_RATE).quantize(CENT, ROUND_HALF_UP)
gross_total = net_total + vat

print(f"{'Net total:':<12}{net_total:>10}")
print(f"{'VAT 21%:':<12}{vat:>10}")
print(f"{'Total due:':<12}{gross_total:>10}")
