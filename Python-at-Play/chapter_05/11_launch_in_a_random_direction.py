import random

import pygame

random.seed(4)
direction = random.choice([-1, 1])
angle = random.uniform(-30, 30)
velocity = pygame.Vector2(direction * 300, 0).rotate(angle)
print(round(velocity.length()), velocity.x < 0)
