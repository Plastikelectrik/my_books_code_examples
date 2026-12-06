import os

os.environ["SDL_VIDEODRIVER"] = "dummy"
os.environ["SDL_AUDIODRIVER"] = "dummy"
import pygame  # noqa: E402

pygame.init()
screen = pygame.display.set_mode((320, 240))
print("Surface size:", screen.get_size())
pygame.quit()
