from datetime import datetime

dt = datetime(2026, 3, 2, 14, 5)
print(dt.strftime("%d/%m/%Y"))
print(dt.strftime("%A %d %B %Y, %H:%M"))
print(dt.strftime("%Y-%m-%d_%H%M"))
print(f"{dt:%b %d, %Y}")
