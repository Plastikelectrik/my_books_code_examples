import json
from dataclasses import dataclass, asdict
from datetime import date

@dataclass
class Shipment:
    id: str
    ship_date: date

data = [asdict(Shipment("SH-1", date(2026, 3, 2)))]
print(json.dumps(data, default=str))
