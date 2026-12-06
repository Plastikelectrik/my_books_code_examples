weights = [2.4, 18.0, 0.6, 7.25, 22.1]
heavy = [w for w in weights if w > 10]
print(heavy)

codes = [" a-1", "B-2 ", "", "c-3"]
clean = [c.strip().upper() for c in codes if c.strip()]
print(clean)
