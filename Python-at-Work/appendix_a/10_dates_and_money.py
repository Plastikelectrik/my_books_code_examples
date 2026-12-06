from datetime import date, datetime, timedelta, UTC
from zoneinfo import ZoneInfo
date.today() + timedelta(days=30)
datetime.now(UTC).astimezone(ZoneInfo("Europe/London"))
datetime.strptime("02/03/2026", "%d/%m/%Y")
f"{date(2026, 3, 2):%d %b %Y}"

from decimal import Decimal, ROUND_HALF_UP
Decimal("19.99").quantize(Decimal("0.01"), ROUND_HALF_UP)
