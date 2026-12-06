import heapq

weights = [2.4, 18.0, 0.6, 7.25, 22.1, 3.3]
print(sorted(weights, reverse=True)[:3])
print(heapq.nlargest(3, weights))
