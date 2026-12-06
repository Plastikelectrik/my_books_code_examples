# lantern_run.py - version 0.4: slimes, lanterns, and lives
import math

import pygame

from backdrop import Backdrop, make_hills
from camera import Camera
from enemies import Slime, load_slime_frames
from level import Level, load_tileset
from player import JUMP_SPEED, Player
from settings import FPS, GOLD, HEIGHT, IMAGES, WIDTH
from ui import draw_text

FAR_HILLS = [(30, 640), (18, 320), (8, 160)]
NEAR_HILLS = [(24, 480), (12, 240), (6, 96)]
LIVES = 3
INVULNERABLE = 1.5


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


def is_stomp(player, enemy):
    return (player.vel.y > 0
            and player.rect.bottom - enemy.rect.top < 12)


class Game:
    def __init__(self):
        self.level = Level("level1.txt", load_tileset())
        self.start = self.level.spawns["P"][0]
        self.player = Player(self.start)
        frames = load_slime_frames()
        self.slimes = pygame.sprite.Group(
            Slime(spot, frames) for spot in self.level.spawns["S"])
        self.lanterns = list(self.level.spawns["L"])
        self.total = len(self.lanterns)
        self.camera = Camera((WIDTH, HEIGHT), self.level.rect)
        self.camera.snap_to(self.player.rect.center)
        self.lives = LIVES
        self.hurt_timer = 0.0
        self.over = False

    def lose_life(self):
        self.lives -= 1
        self.camera.add_trauma(0.5)
        if self.lives <= 0:
            self.over = True
            return
        self.player.respawn(self.start)
        self.camera.snap_to(self.player.rect.center)
        self.hurt_timer = INVULNERABLE

    def update(self, dt, keys):
        if self.over:
            return
        player, level = self.player, self.level
        self.hurt_timer -= dt
        player.update(dt, level, keys)
        self.slimes.update(dt, level, player)

        for slime in pygame.sprite.spritecollide(
                player, self.slimes, False):
            if is_stomp(player, slime):
                slime.kill()
                player.vel.y = -JUMP_SPEED * 0.6
                self.camera.add_trauma(0.2)
            elif self.hurt_timer <= 0:
                self.lose_life()
                break

        fell = player.rect.top > level.rect.bottom
        if fell or level.hazards_near(player.rect):
            self.lose_life()

        for spot in self.lanterns[:]:
            if player.rect.colliderect((spot[0] + 8, spot[1], 16, 28)):
                self.lanterns.remove(spot)
        self.camera.update(dt, player.rect.center, player.facing)

    def draw(self, screen, backdrop, lantern, font, time):
        offset = self.camera.offset
        backdrop.draw(screen, offset)
        self.level.draw(screen, offset)
        draw_lanterns(screen, lantern, self.lanterns, offset, time)
        for slime in self.slimes:
            slime.draw(screen, offset)
        if self.hurt_timer <= 0 or int(self.hurt_timer * 10) % 2:
            self.player.draw(screen, offset)

        found = self.total - len(self.lanterns)
        draw_text(screen, font, f"LANTERNS {found}/{self.total}",
                  GOLD, topleft=(16, 12))
        draw_text(screen, font, f"LIVES {self.lives}",
                  topright=(WIDTH - 16, 12))
        if self.over:
            draw_text(screen, font, "GAME OVER - press Enter",
                      center=(WIDTH // 2, HEIGHT // 2))


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Lantern Run")
    clock = pygame.time.Clock()
    font = pygame.font.Font(None, 36)
    backdrop = make_backdrop()
    lantern = pygame.image.load(IMAGES / "lantern.png")
    lantern = lantern.convert_alpha()
    game = Game()
    time = 0.0

    running = True
    while running:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        time += dt
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN:
                if event.key in (pygame.K_SPACE, pygame.K_UP,
                                 pygame.K_w):
                    game.player.press_jump()
                elif event.key == pygame.K_RETURN and game.over:
                    game = Game()

        game.update(dt, pygame.key.get_pressed())
        game.draw(screen, backdrop, lantern, font, time)
        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
