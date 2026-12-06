orders = [("A-1", "Leeds"), ("A-2", "York"), ("A-3", "Leeds")]

by_city = {}
for order_id, city in orders:
    by_city.setdefault(city, []).append(order_id)

print(by_city)
