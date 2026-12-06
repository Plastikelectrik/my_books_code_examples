prices = {"SKU-101": 4.75}
code = "SKU-999"

# LBYL
if code in prices:
    price = prices[code]
else:
    price = None

# EAFP
try:
    price = prices[code]
except KeyError:
    price = None
