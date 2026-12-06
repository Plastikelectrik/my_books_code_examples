weights = [2.4, 18.0, 0.6, 7.25]
print(len(weights), sum(weights))
print(min(weights), max(weights))
print(list(reversed(weights)))
print(any(w > 15 for w in weights))
print(all(w > 0 for w in weights))
