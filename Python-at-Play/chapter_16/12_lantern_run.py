# lantern_run.py - version 0.3: camera, parallax, and shake
import math

import pygame

from backdrop import Backdrop, make_hills
from camera import Camera
from level import Level, load_tileset
from player import Player
from settings import FPS, HEIGHT, IMAGES, WIDTH

FAR_HILLS = [(30, 640), (18, 320), (8, 160)]
NEAR_HILLS = [(24, 480), (12, 240), (6, 96)]


def make_backdrop():
    sky = pygame.image.load(IMAGES / "night_sky.png").convert()
    backdrop = Backdrop(sky)
    backdrop.add(make_hills(1920, 300, 170, FAR_HILLS,
                            (44, 38, 82)), 0.2)
    backdrop.add(make_hills(1920, 220, 120, NEAR_HILLS,
                            (32, 27, 60)), 0.5)
    return backdrop


def draw_lanterns(surface, image, spots, offset, time):
    for i, (x, y) in enumerate(spots):
        bob = math.sin(time * 3 + i) * 3
        surface.blit(image, (x + 8 - offset[0],
                             y + 4 + bob - offset[1]))


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Lantern Run")
    clock = pygame.time.Clock()
    backdrop = make_backdrop()
    lantern = pygame.image.load(IMAGES / "lantern.png")
    lantern = lantern.convert_alpha()
    level = Level("level1.txt", load_tileset())
    start = level.spawns["P"][0]
    player = Player(start)
    camera = Camera((WIDTH, HEIGHT), level.rect)
    camera.snap_to(player.rect.center)
    time = 0.0

    running = True
    while running:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        time += dt
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN and event.key in (
                    pygame.K_SPACE, pygame.K_UP, pygame.K_w):
                player.press_jump()

        fall_speed = player.vel.y
        player.update(dt, level, pygame.key.get_pressed())
        if player.just_landed and fall_speed > 600:
            camera.add_trauma(0.4)
        fell = player.rect.top > level.rect.bottom
        if fell or level.hazards_near(player.rect):
            player.respawn(start)
            camera.snap_to(player.rect.center)
        camera.update(dt, player.rect.center, player.facing)

        offset = camera.offset
        backdrop.draw(screen, offset)
        level.draw(screen, offset)
        draw_lanterns(screen, lantern, level.spawns["L"],
                      offset, time)
        player.draw(screen, offset)
        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
