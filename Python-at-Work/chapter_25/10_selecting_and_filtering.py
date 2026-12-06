print(orders.loc[orders["region"] == "East", "amount"].sum())
print(orders.iloc[0]["customer"])
