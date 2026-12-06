def total(items, rate=0.21):
    return sum([i["qty"] * i["price"] for i in items]) * (1 + rate)
