prices = [8.50, 0.04, 1.15, 24.99]

# loop
with_vat = []
for p in prices:
    with_vat.append(round(p * 1.21, 2))

# comprehension
with_vat = [round(p * 1.21, 2) for p in prices]
print(with_vat)
