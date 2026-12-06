import pygame


def tinted(image, color):
    result = image.copy()
    result.fill(color, special_flags=pygame.BLEND_RGB_MULT)
    return result


white = pygame.Surface((4, 4))
white.fill((255, 255, 255))
print(tinted(white, (255, 80, 80)).get_at((0, 0)))
