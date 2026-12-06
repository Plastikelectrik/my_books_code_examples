# price_lookup.py
PRICE_LIST = {
    "WRAP-500": 8.50,
    "LABEL-A6": 0.04,
    "BOARD-1M": 1.15,
    "TAPE-48": 2.30,
}

order_lines = [
    ("WRAP-500", 12),
    ("LABEL-A6", 300),
    ("PALLET-X", 2),
    ("TAPE-48", 10),
]

total = 0.0
unknown = []
for code, qty in order_lines:
    price = PRICE_LIST.get(code)
    if price is None:
        unknown.append(code)
        continue
    line_total = price * qty
    total += line_total
    print(f"{code:<10}{qty:>5} x {price:>5.2f}"
          f" = {line_total:>7.2f}")

print(f"{'Order total':<26}{total:>7.2f}")
if unknown:
    print("Check these codes:", ", ".join(unknown))
