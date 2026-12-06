def split_vat(gross, rate):
    net = gross / (1 + rate)
    return round(net, 2), round(gross - net, 2)

net, vat = split_vat(121.0, 0.21)
print(net, vat)
