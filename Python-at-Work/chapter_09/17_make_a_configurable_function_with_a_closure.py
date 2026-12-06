def make_vat_calculator(rate):
    def calculate(net):
        return round(net * (1 + rate), 2)
    return calculate

uk_vat = make_vat_calculator(0.20)
es_vat = make_vat_calculator(0.21)
print(uk_vat(100), es_vat(100))
