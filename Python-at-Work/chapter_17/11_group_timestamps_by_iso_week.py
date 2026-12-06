from datetime import date

d = date(2026, 3, 2)
year, week, weekday = d.isocalendar()
print(f"{year}-W{week:02d}, day {weekday}")
