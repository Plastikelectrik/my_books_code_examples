import random

hits = ["hit_1.wav", "hit_2.wav", "hit_3.wav"]
random.seed(1)
print([random.choice(hits) for _ in range(4)])
