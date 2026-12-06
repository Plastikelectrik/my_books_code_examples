import pygame

pos = pygame.Vector2(0, 0)
target = pygame.Vector2(100, 0)
for _ in range(30):
    pos += (target - pos) * min(1, 8 * (1 / 60))
print(round(pos.x, 1))
