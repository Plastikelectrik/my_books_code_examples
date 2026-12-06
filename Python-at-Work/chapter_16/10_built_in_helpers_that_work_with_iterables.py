orders = [("A-1", 250), ("A-2", 1430), ("A-3", 980)]

print(any(total > 1000 for _, total in orders))
print(all(total > 100 for _, total in orders))
print(max(orders, key=lambda o: o[1]))
print(dict(orders))
print(list(map(str.upper, ["leeds", "york"])))
print(list(filter(None, ["A", "", "B", ""])))
