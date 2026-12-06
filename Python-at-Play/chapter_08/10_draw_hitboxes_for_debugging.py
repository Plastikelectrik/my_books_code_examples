import pygame

DEBUG = True


def draw_debug(screen, rects, color=(255, 60, 60)):
    if DEBUG:
        for rect in rects:
            pygame.draw.rect(screen, color, rect, width=1)
