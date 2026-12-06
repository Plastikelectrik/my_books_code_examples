# benchmark.py - repeatable performance test for Lantern Run
import os
import statistics
import time

os.environ["SDL_VIDEODRIVER"] = "dummy"
import pygame

pygame.init()
screen = pygame.display.set_mode((960, 540))
from effects import Sounds
from lantern_run import Game, make_backdrop

FRAMES = 600
backdrop = make_backdrop()
lantern = pygame.image.load("assets/images/lantern.png")
lantern = lantern.convert_alpha()
font, big = pygame.font.Font(None, 36), pygame.font.Font(None, 80)
game = Game(Sounds([]))


class HoldRight:
    def __getitem__(self, key):
        return key == pygame.K_RIGHT


held = HoldRight()

times = []
for frame in range(FRAMES):
    if frame % 40 == 0:
        game.player.press_jump()
    start = time.perf_counter()
    game.update(1 / 60, held)
    game.draw(screen, backdrop, lantern, font, big)
    times.append((time.perf_counter() - start) * 1000)

times.sort()
print(f"frames: {FRAMES}")
print(f"median: {statistics.median(times):.2f} ms")
print(f"95th percentile: {times[int(FRAMES * 0.95)]:.2f} ms")
print(f"worst: {times[-1]:.2f} ms")
pygame.quit()
