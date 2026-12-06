class Shipment:
    _next_id = 1

    def __init__(self, destination):
        self.id = f"SH-{Shipment._next_id:04d}"
        Shipment._next_id += 1
        self.destination = destination

a, b = Shipment("Leeds"), Shipment("York")
print(a.id, b.id)
