from datetime import date, timedelta

HOLIDAYS = {date(2026, 4, 3), date(2026, 4, 6)}

def add_business_days(start: date, days: int) -> date:
    current = start
    while days > 0:
        current += timedelta(days=1)
        if current.weekday() < 5 and current not in HOLIDAYS:
            days -= 1
    return current

print(add_business_days(date(2026, 4, 1), 5))
