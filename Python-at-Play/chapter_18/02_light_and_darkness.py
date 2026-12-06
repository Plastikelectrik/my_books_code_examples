import pygame

pygame.init()
dark = pygame.Surface((100, 100), pygame.SRCALPHA)
dark.fill((0, 0, 0, 230))
light = pygame.Surface((40, 40), pygame.SRCALPHA)
pygame.draw.circle(light, (0, 0, 0, 200), (20, 20), 20)
dark.blit(light, (30, 30), special_flags=pygame.BLEND_RGBA_SUB)
print(dark.get_at((50, 50)).a, dark.get_at((5, 5)).a)
pygame.quit()
