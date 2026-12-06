import random


def spawn_positions(count, rng=random):
    return [rng.randint(0, 900) for _ in range(count)]


rng = random.Random(42)
print(spawn_positions(3, rng))
print(spawn_positions(3, random.Random(42)))
