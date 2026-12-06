orders["amount_vat"] = (orders["amount"] * 1.21).round(2)
orders["month"] = orders["date"].dt.to_period("M")
orders["size"] = pd.cut(orders["amount"],
                        bins=[0, 500, 1500, float("inf")],
                        labels=["small", "medium", "large"])
print(orders[["order_id", "month", "size"]].head(3))
