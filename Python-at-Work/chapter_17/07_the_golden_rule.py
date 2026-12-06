from datetime import datetime, UTC
from zoneinfo import ZoneInfo

event = datetime.now(UTC)          # what you store
local = event.astimezone(ZoneInfo("Europe/Amsterdam"))
print(event.tzinfo, local.tzinfo)
