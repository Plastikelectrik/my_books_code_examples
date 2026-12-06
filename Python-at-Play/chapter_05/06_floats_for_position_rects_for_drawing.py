import pygame

rect = pygame.Rect(0, 0, 16, 16)
pos = pygame.Vector2(100, 100)
velocity = pygame.Vector2(30, 0)     # slow: 0.5 px per frame
for _ in range(60):
    pos += velocity * (1 / 60)
rect.center = (round(pos.x), round(pos.y))
print(pos, rect.center)
