import pygame

direction = pygame.Vector2(1, 1)          # right and down
if direction.length() > 0:
    direction = direction.normalize()
velocity = direction * 200
print(round(velocity.length()))
