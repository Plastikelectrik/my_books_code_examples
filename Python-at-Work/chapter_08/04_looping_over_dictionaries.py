stock = {"Leeds": 410, "York": 95, "Hull": 230}

for depot in stock:
    print(depot)

print(sum(stock.values()))

for depot, units in stock.items():
    print(f"{depot:<6}{units:>5}")
