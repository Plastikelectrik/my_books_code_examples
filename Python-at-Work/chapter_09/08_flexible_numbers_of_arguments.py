def total(*amounts):
    return sum(amounts)

def describe(**fields):
    for key, value in fields.items():
        print(f"{key}: {value}")

print(total(12.5, 7.5, 30))
describe(order="A-1042", city="Leeds")
