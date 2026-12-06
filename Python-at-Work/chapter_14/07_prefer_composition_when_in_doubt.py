class Address:
    def __init__(self, street, city):
        self.street = street
        self.city = city

class Customer:
    def __init__(self, name, address):
        self.name = name
        self.address = address      # a Customer has an Address

c = Customer("Maria Lopez", Address("12 Dock Road", "Leeds"))
print(c.address.city)
