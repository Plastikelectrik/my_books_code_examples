speeds = [100, 250, 400]
fast = [s for s in speeds if s > 200]
squares = {n: n * n for n in range(4)}
print(fast, squares)
