import random

random.seed(5)
print(random.randint(1, 6), round(random.uniform(-1, 1), 2))
print(random.choice(["rock", "crate"]))
print(random.choices(["rock", "gold"], weights=[9, 1], k=5))
