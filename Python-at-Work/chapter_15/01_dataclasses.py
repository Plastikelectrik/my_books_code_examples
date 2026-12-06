from dataclasses import dataclass

@dataclass
class Shipment:
    id: str
    destination: str
    pallets: int
    urgent: bool = False

s1 = Shipment("SH-0001", "Leeds", 12)
s2 = Shipment("SH-0001", "Leeds", 12)
print(s1)
print(s1 == s2)
