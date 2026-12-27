def advice(degrees):
    if degrees < 5:
        return "a thick coat"
    if degrees < 18:
        return "a jacket"
    return "a shirt"

assert advice(4) == "a thick coat"
assert advice(5) == "a jacket"
print(advice(25))
