from datetime import datetime, date

d1 = datetime.strptime("02/03/2026", "%d/%m/%Y").date()
d2 = datetime.strptime("2026-03-02 14:05", "%Y-%m-%d %H:%M")
d3 = date.fromisoformat("2026-03-02")
print(d1, d2, d3)
