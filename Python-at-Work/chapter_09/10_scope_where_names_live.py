VAT_RATE = 0.21

def add_vat(net):
    return net * (1 + VAT_RATE)   # reads the global
