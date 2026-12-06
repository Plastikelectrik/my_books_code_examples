# delivery_times.py
from datetime import datetime
from zoneinfo import ZoneInfo

UTC = ZoneInfo("UTC")
DEPOT_ZONES = {
    "Leeds": ZoneInfo("Europe/London"),
    "Rotterdam": ZoneInfo("Europe/Amsterdam"),
}

# (parcel, depot, local pickup, local delivery)
events = [
    ("P-1", "Leeds", "2026-03-28 22:30", "2026-03-29 08:30"),
    ("P-2", "Rotterdam", "2026-03-02 09:00", "2026-03-02 13:15"),
]

def to_utc(text: str, depot: str) -> datetime:
    naive = datetime.strptime(text, "%Y-%m-%d %H:%M")
    return naive.replace(tzinfo=DEPOT_ZONES[depot]).astimezone(UTC)

viewer = ZoneInfo("Europe/London")
for parcel, depot, picked, delivered in events:
    start, end = to_utc(picked, depot), to_utc(delivered, depot)
    hours = (end - start).total_seconds() / 3600
    shown = end.astimezone(viewer)
    print(f"{parcel} {depot:<10} took {hours:>4.2f} h, "
          f"delivered {shown:%d %b %H:%M} UK time")
