import pygame

a = pygame.Vector2(100, 100)
b = pygame.Vector2(120, 110)
radius_a, radius_b = 12, 15
hit = a.distance_to(b) < radius_a + radius_b
print(round(a.distance_to(b), 1), hit)
