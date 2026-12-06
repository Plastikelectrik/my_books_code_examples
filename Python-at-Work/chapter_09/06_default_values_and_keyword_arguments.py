def add_vat(net, rate=0.21):
    return net * (1 + rate)

print(add_vat(100))          # uses the default rate
print(add_vat(100, 0.10))    # reduced rate
