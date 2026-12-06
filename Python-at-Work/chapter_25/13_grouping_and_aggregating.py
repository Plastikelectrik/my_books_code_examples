by_region = orders.groupby("region")["amount"].sum()
print(by_region)
