totals = [250, 980, 1430, 2200]
first_big = next((t for t in totals if t > 1000), None)
print(first_big)
