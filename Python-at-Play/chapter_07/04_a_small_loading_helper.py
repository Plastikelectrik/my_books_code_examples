from functools import cache
from pathlib import Path

import pygame

IMAGES = Path("assets/images")


@cache
def load_image(name, alpha=True):
    image = pygame.image.load(IMAGES / name)
    return image.convert_alpha() if alpha else image.convert()


pygame.init()
pygame.display.set_mode((100, 100))
a = load_image("crate.png")
b = load_image("crate.png")
print(a is b)
pygame.quit()
