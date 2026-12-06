# delay_report.py
depots = ["Leeds", "York", "Hull", "Bradford", "Wakefield"]
deliveries = [412, 288, 190, 355, 240]
late = [9, 21, 2, 0, 13]

ALERT_RATE = 0.05

total_deliveries = 0
total_late = 0
alerts = []

print(f"{'Depot':<11}{'Total':>6}{'Late':>6}{'Rate':>8}")
print("-" * 31)
for depot, total, late_count in zip(depots, deliveries, late,
                                    strict=True):
    rate = late_count / total
    flag = " !" if rate > ALERT_RATE else ""
    print(f"{depot:<11}{total:>6}{late_count:>6}"
          f"{rate:>8.1%}{flag}")
    total_deliveries += total
    total_late += late_count
    if rate > ALERT_RATE:
        alerts.append(depot)

print("-" * 31)
overall = total_late / total_deliveries
print(f"{'All':<11}{total_deliveries:>6}{total_late:>6}"
      f"{overall:>8.1%}")
print()
if alerts:
    print("Needs attention:", ", ".join(alerts))
else:
    print("All depots within target.")
