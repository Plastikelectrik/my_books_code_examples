import pygame

pos = pygame.Vector2(0, 0)
target = pygame.Vector2(30, 40)
speed = 100        # pixels per second
for _ in range(40):
    pos.move_towards_ip(target, speed * (1 / 60))
print(pos)
