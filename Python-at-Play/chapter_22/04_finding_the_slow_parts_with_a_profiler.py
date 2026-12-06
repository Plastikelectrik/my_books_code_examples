import cProfile
import os
import pstats

os.environ["SDL_VIDEODRIVER"] = "dummy"
import pygame

pygame.init()
screen = pygame.display.set_mode((960, 540))
from effects import Sounds
from lantern_run import Game, make_backdrop

backdrop = make_backdrop()
lantern = pygame.image.load("assets/images/lantern.png")
lantern = lantern.convert_alpha()
font, big = pygame.font.Font(None, 36), pygame.font.Font(None, 80)
game = Game(Sounds([]))


class HoldRight:
    def __getitem__(self, key):
        return key == pygame.K_RIGHT


keys = HoldRight()


def play(frames=300):
    for _ in range(frames):
        game.update(1 / 60, keys)
        game.draw(screen, backdrop, lantern, font, big)


cProfile.run("play()", "profile.out")
stats = pstats.Stats("profile.out")
stats.sort_stats("cumulative").print_stats(8)
pygame.quit()
