def add_vat(net, rate):
    vat = net * rate
    total = net + vat
    return total

price = add_vat(100.0, 0.21)
print(price)
print(add_vat(50.0, 0.21) + add_vat(20.0, 0.21))
