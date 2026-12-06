from dataclasses import dataclass

sample = {
    "id": "SH-0042",
    "status": "in_transit",
    "events": [
        {"time": "2026-03-02T08:10:00Z", "place": "Leeds hub"},
        {"time": "2026-03-02T13:45:00Z", "place": "York depot"},
    ],
    "eta": None,
}

@dataclass
class Tracking:
    id: str
    status: str
    last_place: str
    eta: str

def parse_tracking(data: dict) -> Tracking:
    events = data.get("events") or []
    last = events[-1]["place"] if events else "unknown"
    return Tracking(data["id"], data.get("status", "unknown"),
                    last, data.get("eta") or "not available")

print(parse_tracking(sample))
