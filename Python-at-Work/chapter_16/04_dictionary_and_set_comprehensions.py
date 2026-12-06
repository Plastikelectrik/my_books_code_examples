products = [("WRAP", 8.50), ("TAPE", 2.30), ("LABEL", 0.04)]
price_of = {code: price for code, price in products}
print(price_of)

cities = ["Leeds", "york", "LEEDS", "Hull"]
unique = {c.title() for c in cities}
print(sorted(unique))
