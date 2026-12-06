# lantern_run.py - version 0.2: the hero runs and jumps
import pygame

from level import Level, load_tileset
from player import Player
from settings import FPS, HEIGHT, IMAGES, WIDTH


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Lantern Run")
    clock = pygame.time.Clock()
    sky = pygame.image.load(IMAGES / "night_sky.png").convert()
    level = Level("level1.txt", load_tileset())
    start = level.spawns["P"][0]
    player = Player(start)

    running = True
    while running:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN and event.key in (
                    pygame.K_SPACE, pygame.K_UP, pygame.K_w):
                player.press_jump()

        player.update(dt, level, pygame.key.get_pressed())
        fell = player.rect.top > level.rect.bottom
        if fell or level.hazards_near(player.rect):
            player.respawn(start)

        # temporary camera: keep the hero centered horizontally
        x = player.rect.centerx - WIDTH // 2
        x = max(0, min(x, level.rect.width - WIDTH))
        offset = (x, level.rect.height - HEIGHT)

        screen.blit(sky, (0, 0))
        level.draw(screen, offset)
        player.draw(screen, offset)
        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
