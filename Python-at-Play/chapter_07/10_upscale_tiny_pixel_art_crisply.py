import pygame

PIXEL_SCALE = 3
tile = pygame.Surface((16, 16))
big = pygame.transform.scale_by(tile, PIXEL_SCALE)
print(big.get_size())
