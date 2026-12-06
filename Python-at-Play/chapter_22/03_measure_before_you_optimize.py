import timeit

import pygame

pygame.init()
screen = pygame.display.set_mode((960, 540))
raw = pygame.image.load("assets/images/hero_sheet.png")
converted = raw.convert_alpha()

slow = timeit.timeit(lambda: screen.blit(raw, (0, 0)), number=5000)
fast = timeit.timeit(lambda: screen.blit(converted, (0, 0)),
                     number=5000)
print(f"unconverted: {slow * 1000:.0f} ms")
print(f"converted:   {fast * 1000:.0f} ms")
pygame.quit()
