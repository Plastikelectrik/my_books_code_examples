import json
from pathlib import Path

route = {
    "route": "LDS-07",
    "driver": "Sam",
    "stops": [{"postcode": "LS1 4DY", "parcels": 3},
              {"postcode": "LS6 3QG", "parcels": 1}],
    "completed": False,
}

path = Path("route.json")
path.write_text(json.dumps(route, indent=2), encoding="utf-8")

loaded = json.loads(path.read_text(encoding="utf-8"))
total = sum(stop["parcels"] for stop in loaded["stops"])
print(loaded["driver"], total, loaded["completed"])
