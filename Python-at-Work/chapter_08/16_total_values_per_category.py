sales = [("North", 1200), ("South", 950),
         ("North", 1340), ("East", 780)]

totals = {}
for region, amount in sales:
    totals[region] = totals.get(region, 0) + amount

for region, total in sorted(totals.items()):
    print(f"{region:<6}{total:>6}")
