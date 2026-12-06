import pygame

pygame.init()
pygame.display.set_mode((1, 1))
from enemies import Slime, load_slime_frames


class FakeLevel:
    def kind_at(self, col, row):
        return "0" if row == 5 and 0 <= col <= 3 else "."

    def solids_near(self, rect):
        return []


class FarAway:
    rect = pygame.Rect(2000, 0, 10, 10)


slime = Slime((32, 128), load_slime_frames())
level = FakeLevel()
for _ in range(120):
    slime.update(1 / 30, level, FarAway)
    if slime.direction == -1:
        print("turned at x =", slime.rect.right)
        break
pygame.quit()
