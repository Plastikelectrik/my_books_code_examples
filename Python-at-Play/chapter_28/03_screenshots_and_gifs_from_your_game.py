import time
from pathlib import Path

import pygame


def save_screenshot(screen, folder="screenshots"):
    Path(folder).mkdir(exist_ok=True)
    name = time.strftime("lantern-%Y%m%d-%H%M%S.png")
    path = Path(folder) / name
    pygame.image.save(screen, path)
    return path


pygame.init()
screen = pygame.display.set_mode((960, 540))
screen.fill((24, 22, 48))
path = save_screenshot(screen)
print(path.suffix, pygame.image.load(path).get_size())
pygame.quit()
