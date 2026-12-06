import random

import pygame

random.seed(4)
particles = []
for _ in range(3):
    velocity = pygame.Vector2(random.uniform(40, 120), 0)
    velocity.rotate_ip(random.uniform(-180, 0))   # upwards
    particles.append([pygame.Vector2(100, 200), velocity, 0.5])

for p in particles:
    p[0] += p[1] * 0.1        # move for a tenth of a second
    p[2] -= 0.1               # age
    print(round(p[0].x), round(p[0].y), round(p[2], 1))
