import statistics

times = [48.5, 52.0, 61.3, 44.9, 38.0, 95.2, 57.7]
print("median:", statistics.median(times))
print("mean:", round(statistics.mean(times), 1))
q = statistics.quantiles(times, n=4)
print("middle half:", q[0], "to", q[2])
