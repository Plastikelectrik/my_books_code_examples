# backdrop.py - parallax background layers
import math

import pygame


def make_hills(width, height, base, waves, color):
    """A transparent surface with a hilly silhouette."""
    surface = pygame.Surface((width, height), pygame.SRCALPHA)
    points = [(0, height)]
    for x in range(0, width + 1, 8):
        y = base + sum(amp * math.sin(2 * math.pi * x / length)
                       for amp, length in waves)
        points.append((x, y))
    points.append((width, height))
    pygame.draw.polygon(surface, color, points)
    return surface


class Backdrop:
    def __init__(self, sky):
        self.sky = sky
        self.layers = []          # (surface, factor) pairs

    def add(self, surface, factor):
        self.layers.append((surface, factor))

    def draw(self, surface, offset):
        surface.blit(self.sky, (0, 0))
        for image, factor in self.layers:
            width = image.get_width()
            x = -(offset[0] * factor) % width
            y = surface.get_height() - image.get_height()
            surface.blit(image, (x - width, y))
            surface.blit(image, (x, y))
