import pygame

velocity = pygame.Vector2(300, 200)
floor_normal = pygame.Vector2(0, -1)
print(velocity.reflect(floor_normal))
