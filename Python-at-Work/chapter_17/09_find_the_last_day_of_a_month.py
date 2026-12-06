import calendar
from datetime import date

def month_end(year: int, month: int) -> date:
    last_day = calendar.monthrange(year, month)[1]
    return date(year, month, last_day)

print(month_end(2026, 2), month_end(2028, 2))
