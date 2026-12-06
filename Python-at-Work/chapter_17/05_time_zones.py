from datetime import datetime
from zoneinfo import ZoneInfo

london = ZoneInfo("Europe/London")
rotterdam = ZoneInfo("Europe/Amsterdam")

pickup = datetime(2026, 3, 2, 9, 0, tzinfo=london)
print(pickup)
print(pickup.astimezone(rotterdam))
