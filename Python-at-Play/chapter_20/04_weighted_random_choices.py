import random
from collections import Counter

random.seed(1)
kinds = ["rock", "crate", "gold crate"]
weights = [60, 35, 5]
picks = random.choices(kinds, weights, k=1000)
print(Counter(picks).most_common())
