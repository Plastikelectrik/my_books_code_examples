items = [3, 1, 2]                 # list (mutable, ordered)
items.append(4); items.sort()
point = (53.8, -1.5)              # tuple (fixed)
prices = {"TAPE": 2.3}            # dict (key -> value)
prices.get("WRAP", 0.0)
for key, value in prices.items(): ...
seen = {"Leeds", "York"}          # set (unique)
a & b, a | b, a - b               # set operations
