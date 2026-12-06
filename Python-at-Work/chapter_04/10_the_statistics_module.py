import statistics

delivery_days = [2, 3, 3, 4, 2, 7, 3, 2, 3]
print(statistics.mean(delivery_days))
print(statistics.median(delivery_days))
print(statistics.mode(delivery_days))
print(round(statistics.stdev(delivery_days), 2))
