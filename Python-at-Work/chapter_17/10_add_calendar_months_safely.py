import calendar
from datetime import date

def add_months(d: date, months: int) -> date:
    index = d.month - 1 + months
    year, month = d.year + index // 12, index % 12 + 1
    day = min(d.day, calendar.monthrange(year, month)[1])
    return date(year, month, day)

print(add_months(date(2026, 1, 31), 1))
print(add_months(date(2026, 11, 15), 3))
