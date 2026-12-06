codes = ["b12", "A3", "a20", "B1"]
print(sorted(codes, key=str.lower))
print(sorted(codes, key=lambda c: int(c[1:])))
