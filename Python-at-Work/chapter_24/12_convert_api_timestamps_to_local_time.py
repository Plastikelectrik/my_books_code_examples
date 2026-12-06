from datetime import datetime
from zoneinfo import ZoneInfo

stamp = "2026-03-02T13:45:00Z"
utc_time = datetime.fromisoformat(stamp.replace("Z", "+00:00"))
uk = utc_time.astimezone(ZoneInfo("Europe/London"))
print(f"{uk:%d %b %H:%M}")
