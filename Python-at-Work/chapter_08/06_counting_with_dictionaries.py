from collections import Counter

cities = ["Leeds", "York", "Leeds", "Hull", "Leeds", "York"]
counts = Counter(cities)
print(counts.most_common(2))
print(counts["Leeds"], counts["Selby"])
