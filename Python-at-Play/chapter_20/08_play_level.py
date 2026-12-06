# play_level.py - a designer's tool: play any level directly
import sys

import pygame

from effects import Sounds
from lantern_run import Game, make_backdrop
from settings import FPS, HEIGHT, IMAGES, WIDTH


def main(level_name):
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption(f"Lantern Run - {level_name}")
    clock = pygame.time.Clock()
    font = pygame.font.Font(None, 36)
    big_font = pygame.font.Font(None, 80)
    backdrop = make_backdrop()
    lantern = pygame.image.load(IMAGES / "lantern.png")
    lantern = lantern.convert_alpha()
    sounds = Sounds(["jump", "coin", "hit", "explosion"])
    game = Game(sounds, level_name)

    running = True
    while running:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN:
                if event.key in (pygame.K_SPACE, pygame.K_UP,
                                 pygame.K_w):
                    game.player.press_jump()
                elif event.key == pygame.K_r:
                    game = Game(sounds, level_name)
        game.update(dt, pygame.key.get_pressed())
        game.draw(screen, backdrop, lantern, font, big_font)
        pygame.display.flip()
    pygame.quit()


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "level2.txt")
