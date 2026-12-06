import pygame

glow = pygame.Surface((80, 80), pygame.SRCALPHA)
pygame.draw.circle(glow, (250, 200, 70, 90), (40, 40), 40)
pygame.draw.circle(glow, (250, 200, 70, 255), (40, 40), 12)
print(glow.get_at((0, 0)), glow.get_at((40, 40)))
