print(orders["amount"].isna().sum(), "missing amount")
print(orders["customer"].unique().tolist())
