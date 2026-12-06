import pygame

level_size = (1920, 544)
full = pygame.Surface(level_size, pygame.SRCALPHA)
# draw every tile onto `full` once, at load time, then each frame:
view = pygame.Rect(400, 0, 960, 540)
print(full.subsurface(view).get_size())
