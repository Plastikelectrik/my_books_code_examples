import pygame

base = pygame.Color(110, 80, 200)
light = base.lerp("white", 0.35)
dark = base.lerp("black", 0.35)
print(tuple(light), tuple(dark))
