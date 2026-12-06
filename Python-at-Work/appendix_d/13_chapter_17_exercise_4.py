from datetime import date, timedelta

def next_friday(d: date) -> date:
    days_ahead = (4 - d.weekday()) % 7 or 7
    return d + timedelta(days=days_ahead)

print(next_friday(date(2026, 3, 2)))
print(next_friday(date(2026, 3, 6)))
