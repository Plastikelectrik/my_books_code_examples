summary = orders.groupby("channel").agg(
    orders=("order_id", "count"),
    revenue=("amount", "sum"),
    avg_order=("amount", "mean"),
).round(2)
print(summary)
