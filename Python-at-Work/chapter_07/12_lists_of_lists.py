orders = [
    ["A-100", "Leeds", 3],
    ["A-101", "York", 1],
    ["A-102", "Leeds", 5],
]

for order_id, city, boxes in orders:
    print(f"{order_id} to {city}: {boxes} boxes")

print(orders[2][1])
