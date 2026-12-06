import pygame

position = pygame.Vector2(100, 200)
velocity = pygame.Vector2(150, -110)    # pixels per second
dt = 0.5

position += velocity * dt
print(position)
print(velocity.x, velocity.y)
print(round(velocity.length(), 1))
