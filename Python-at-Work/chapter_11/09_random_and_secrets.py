import random

random.seed(42)  # same results every run
depots = ["Leeds", "York", "Hull", "Selby"]
print(random.choice(depots))
print(random.sample(depots, 2))
print(random.randint(1, 6))
