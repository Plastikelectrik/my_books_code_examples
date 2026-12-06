# lantern_run.py - version 0.1: level viewer
import pygame

from level import Level, load_tileset
from settings import FPS, GOLD, HEIGHT, IMAGES, WIDTH

SCROLL_SPEED = 400


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Lantern Run - level viewer")
    clock = pygame.time.Clock()
    sky = pygame.image.load(IMAGES / "night_sky.png").convert()
    lantern = pygame.image.load(IMAGES / "lantern.png").convert_alpha()
    level = Level("level1.txt", load_tileset())
    offset = pygame.Vector2(0, level.rect.height - HEIGHT)

    running = True
    while running:
        dt = clock.tick(FPS) / 1000
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        keys = pygame.key.get_pressed()
        speed = SCROLL_SPEED * (3 if keys[pygame.K_LSHIFT] else 1)
        offset.x += (keys[pygame.K_RIGHT] - keys[pygame.K_LEFT]) * (
            speed * dt)
        offset.x = max(0, min(offset.x, level.rect.width - WIDTH))
        view = (round(offset.x), round(offset.y))

        screen.blit(sky, (0, 0))
        level.draw(screen, view)
        for x, y in level.spawns["L"]:
            screen.blit(lantern, (x + 8 - view[0], y + 8 - view[1]))
        for x, y in level.spawns["S"]:
            body = (x - view[0], y + 14 - view[1], 32, 18)
            pygame.draw.ellipse(screen, (110, 210, 150), body)
        for x, y in level.spawns["P"] + level.spawns["E"]:
            pygame.draw.rect(screen, GOLD,
                             (x - view[0], y - view[1], 32, 32), 2)
        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
