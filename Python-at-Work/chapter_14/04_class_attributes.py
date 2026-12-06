class Truck:
    MAX_PALLETS = 26          # shared by every truck

    def __init__(self, plate):
        self.plate = plate
        self.pallets = 0

    def load(self, count):
        if self.pallets + count > self.MAX_PALLETS:
            raise ValueError(
                f"{self.plate}: only "
                f"{self.MAX_PALLETS - self.pallets} spaces left")
        self.pallets += count

truck = Truck("LD26 XYZ")
truck.load(20)
try:
    truck.load(10)
except ValueError as err:
    print(err)
