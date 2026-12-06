top_per_region = (orders.sort_values("amount", ascending=False)
                  .groupby("region").head(1))
print(top_per_region[["region", "customer", "amount"]])
