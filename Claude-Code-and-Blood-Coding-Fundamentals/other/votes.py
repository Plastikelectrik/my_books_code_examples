def ranking(votes):
    times = {}
    for v in votes:
        times[v] = times.get(v, 0) + 1
    return sorted(times.items(), key=lambda p: (-p[1], p[0]))

votes = ["pizza", "soup", "pizza", "salad", "soup"]
print(ranking(votes))
