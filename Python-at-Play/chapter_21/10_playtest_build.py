# playtest_build.py - Lantern Run with logging and hot reloading
import sys

import pygame

import tuning
from effects import Sounds
from lantern_run import make_backdrop
from playtest import EventLog, LoggedGame
from settings import FPS, HEIGHT, IMAGES, WIDTH
from watcher import FileWatcher


def main(level_name):
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption(f"Lantern Run PLAYTEST - {level_name}")
    clock = pygame.time.Clock()
    font = pygame.font.Font(None, 36)
    big_font = pygame.font.Font(None, 80)
    backdrop = make_backdrop()
    lantern = pygame.image.load(IMAGES / "lantern.png")
    lantern = lantern.convert_alpha()
    sounds = Sounds(["jump", "coin", "hit", "explosion"])
    if not tuning.TUNING_FILE.exists():
        tuning.write_defaults()
    tuning.load()
    watcher = FileWatcher(tuning.TUNING_FILE)
    log = EventLog("playtest_events.csv")
    game = LoggedGame(sounds, level_name, log)

    running = True
    while running:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        if watcher.changed(dt):
            for change in tuning.load():
                print("tuning:", change)
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN:
                if event.key in (pygame.K_SPACE, pygame.K_UP,
                                 pygame.K_w):
                    game.player.press_jump()
                elif event.key in (pygame.K_r, pygame.K_RETURN):
                    game = LoggedGame(sounds, level_name, log)
        game.update(dt, pygame.key.get_pressed())
        game.draw(screen, backdrop, lantern, font, big_font)
        pygame.display.flip()
    pygame.quit()


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "level1.txt")
