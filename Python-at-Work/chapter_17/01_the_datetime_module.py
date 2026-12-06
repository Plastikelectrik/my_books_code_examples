from datetime import date, time, datetime

shipped = date(2026, 3, 2)
cutoff = time(16, 30)
scanned = datetime(2026, 3, 2, 14, 5, 30)

print(shipped)
print(cutoff)
print(scanned)
print(scanned.date(), scanned.hour, scanned.minute)
