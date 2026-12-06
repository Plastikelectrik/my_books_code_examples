cities = ["Leeds", "York", "Leeds", "Hull", "Leeds", "York"]

counts = {}
for city in cities:
    counts[city] = counts.get(city, 0) + 1

print(counts)
