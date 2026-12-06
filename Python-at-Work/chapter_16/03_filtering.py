stock = [12, 0, 5, 0]
labels = ["in stock" if s > 0 else "sold out" for s in stock]
print(labels)
