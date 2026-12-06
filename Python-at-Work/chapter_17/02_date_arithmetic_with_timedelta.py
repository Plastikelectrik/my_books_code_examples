from datetime import date, datetime, timedelta

ordered = date(2026, 2, 26)
due = ordered + timedelta(days=30)
print(due)

start = datetime(2026, 3, 2, 8, 15)
end = datetime(2026, 3, 2, 11, 40)
duration = end - start
print(duration)
print(duration.total_seconds() / 60, "minutes")

print((date(2026, 12, 25) - date(2026, 3, 2)).days)
