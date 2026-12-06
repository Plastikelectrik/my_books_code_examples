class Product:
    def __init__(self, code, price):
        self.code, self.price = code, price

    def __lt__(self, other):
        return self.price < other.price

    def __eq__(self, other):
        return self.price == other.price

    def __repr__(self):
        return f"Product({self.code!r}, {self.price})"

print(sorted([Product("TAPE", 2.3), Product("WRAP", 8.5),
              Product("LABEL", 0.04)]))
