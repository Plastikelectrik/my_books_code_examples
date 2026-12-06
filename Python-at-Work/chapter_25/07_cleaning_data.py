orders["customer"] = orders["customer"].str.strip().str.title()
print(orders["customer"].unique().tolist())
