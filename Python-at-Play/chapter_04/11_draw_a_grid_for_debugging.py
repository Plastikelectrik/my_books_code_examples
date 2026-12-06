import pygame


def draw_grid(surface, step=50, color=(50, 45, 80)):
    width, height = surface.get_size()
    for x in range(0, width, step):
        pygame.draw.line(surface, color, (x, 0), (x, height))
    for y in range(0, height, step):
        pygame.draw.line(surface, color, (0, y), (width, y))
