orders = [("A-1", 250), ("A-2", 980), ("A-3", 120)]
by_value = sorted(orders, key=lambda order: order[1])
print(by_value)
