# lantern_perf.py - Lantern Run with the performance overlay
import pygame

from effects import Sounds
from lantern_run import Game, make_backdrop
from perf import PerfOverlay
from settings import FPS, HEIGHT, IMAGES, WIDTH


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    clock = pygame.time.Clock()
    font, big = pygame.font.Font(None, 36), pygame.font.Font(None, 80)
    backdrop = make_backdrop()
    lantern = pygame.image.load(IMAGES / "lantern.png").convert_alpha()
    game = Game(Sounds(["jump", "coin", "hit", "explosion"]))
    perf = PerfOverlay()

    running = True
    while running:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        perf.frame(dt)
        for event in pygame.event.get():
            perf.handle(event)
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN and event.key in (
                    pygame.K_SPACE, pygame.K_UP, pygame.K_w):
                game.player.press_jump()
        perf.begin("update")
        game.update(dt, pygame.key.get_pressed())
        perf.end("update")
        perf.begin("draw")
        game.draw(screen, backdrop, lantern, font, big)
        perf.end("draw")
        perf.draw(screen)
        pygame.display.flip()
    pygame.quit()


if __name__ == "__main__":
    main()
