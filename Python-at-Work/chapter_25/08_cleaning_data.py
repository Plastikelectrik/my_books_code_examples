missing = orders[orders["amount"].isna()]
print("Excluded orders:", missing["order_id"].tolist())
orders = orders.dropna(subset=["amount"])
print(len(orders), "orders kept")
