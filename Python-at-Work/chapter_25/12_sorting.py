top = orders.sort_values("amount", ascending=False).head(3)
print(top[["customer", "amount"]])
