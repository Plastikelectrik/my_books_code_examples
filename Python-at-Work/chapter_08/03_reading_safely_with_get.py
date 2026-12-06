prices = {"SKU-101": 4.75}
print(prices.get("SKU-999"))
print(prices.get("SKU-999", 0.0))
print("SKU-101" in prices)
