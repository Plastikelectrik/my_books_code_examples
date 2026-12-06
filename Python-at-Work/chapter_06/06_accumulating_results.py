prices = [8.50, 0.04, 1.15, 24.99, 3.20]

expensive = []
for price in prices:
    if price > 5:
        expensive.append(price)

print(expensive)
