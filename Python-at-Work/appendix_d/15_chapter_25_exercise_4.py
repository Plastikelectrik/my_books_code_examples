import pandas as pd

orders = pd.DataFrame({
    "date": pd.to_datetime(["2026-01-04", "2026-01-15",
                            "2026-02-02"]),
    "amount": [1200.0, 980.0, 720.0],
})
monthly = (orders.groupby(orders["date"].dt.to_period("M"))
           ["amount"].mean().round(2))
print(monthly.to_dict())
