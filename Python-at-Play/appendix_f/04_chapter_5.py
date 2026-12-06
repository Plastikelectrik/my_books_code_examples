import pygame

MAX_SPEED = 700
velocity = pygame.Vector2(300, 400)       # speed 500
for bounce in range(8):
    velocity.y = -velocity.y
    velocity *= 1.05
    if velocity.length() > MAX_SPEED:
        velocity.scale_to_length(MAX_SPEED)
print(round(velocity.length()))
