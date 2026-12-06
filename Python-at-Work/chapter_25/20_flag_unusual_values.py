median = orders["amount"].median()
odd = orders[orders["amount"] > 2 * median]
print(f"median {median}:", odd["order_id"].tolist())
