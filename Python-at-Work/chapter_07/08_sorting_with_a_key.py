names = ["maya", "Tom", "priya", "Ana"]
print(sorted(names))
print(sorted(names, key=str.lower))

codes = ["P-87", "P-104", "P-9"]
print(sorted(codes))
print(sorted(codes, key=lambda c: int(c.split("-")[1])))
