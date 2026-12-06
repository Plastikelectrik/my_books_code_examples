prices = {"SKU-101": 4.50}
prices["SKU-204"] = 12.00     # add
prices["SKU-101"] = 4.75      # update
print(prices)

del prices["SKU-204"]          # remove
print(prices)
