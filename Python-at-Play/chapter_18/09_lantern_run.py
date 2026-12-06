# lantern_run.py - version 1.0: effects, light, and the exit
import math

import pygame

from backdrop import Backdrop, make_hills
from camera import Camera
from effects import Darkness, Particles, Sounds
from enemies import Slime, load_slime_frames
from level import Level, load_tileset
from player import JUMP_SPEED, Player
from settings import FPS, GOLD, HEIGHT, IMAGES, WIDTH, WHITE
from ui import draw_text

FAR_HILLS = [(30, 640), (18, 320), (8, 160)]
NEAR_HILLS = [(24, 480), (12, 240), (6, 96)]
LIVES = 3
INVULNERABLE = 1.5
DUST = (170, 150, 200)
SLIME_GREEN = (90, 210, 130)
BASE_LIGHT, LIGHT_PER_LANTERN = 80, 22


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
    def __init__(self, sounds, level_name="level1.txt"):
        self.sounds = sounds
        self.level = Level(level_name, load_tileset())
        self.start = self.level.spawns["P"][0]
        self.player = Player(self.start)
        frames = load_slime_frames()
        self.slimes = pygame.sprite.Group(
            Slime(spot, frames) for spot in self.level.spawns["S"])
        self.lanterns = list(self.level.spawns["L"])
        self.total = len(self.lanterns)
        ex, ey = self.level.spawns["E"][0]
        self.door = pygame.Rect(ex + 4, ey - 16, 24, 48)
        self.camera = Camera((WIDTH, HEIGHT), self.level.rect)
        self.camera.snap_to(self.player.rect.center)
        self.particles = Particles()
        self.darkness = Darkness((WIDTH, HEIGHT))
        self.lives = LIVES
        self.hurt_timer = 0.0
        self.time = 0.0
        self.state = "playing"        # or "over", "complete"

    @property
    def found(self):
        return self.total - len(self.lanterns)

    def lose_life(self):
        self.lives -= 1
        self.sounds.play("hit")
        self.camera.add_trauma(0.6)
        self.particles.burst(self.player.rect.center, WHITE, 20,
                             angle=(-180, 180))
        if self.lives <= 0:
            self.state = "over"
            return
        self.player.respawn(self.start)
        self.camera.snap_to(self.player.rect.center)
        self.hurt_timer = INVULNERABLE

    def update(self, dt, keys):
        self.particles.update(dt)
        if self.state != "playing":
            self.camera.update(dt, self.player.rect.center)
            return
        self.time += dt
        player, level = self.player, self.level
        self.hurt_timer -= dt
        fall_speed = player.vel.y
        player.update(dt, level, keys)
        self.slimes.update(dt, level, player)
        self.react_to_movement(fall_speed)
        self.check_slimes()
        fell = player.rect.top > level.rect.bottom
        if fell or level.hazards_near(player.rect):
            self.lose_life()
        self.collect_lanterns()
        if self.found == self.total and \
                player.rect.colliderect(self.door):
            self.state = "complete"
            self.sounds.play("coin")
            self.particles.burst(self.door.center, GOLD, 40,
                                 angle=(-180, 180), life=1.2)
        self.camera.update(dt, player.rect.center, player.facing)

    def react_to_movement(self, fall_speed):
        player = self.player
        if player.just_jumped:
            self.sounds.play("jump")
            self.particles.burst(player.rect.midbottom, DUST, 6,
                                 speed=(30, 80), angle=(-170, -10))
        if player.just_landed and fall_speed > 300:
            count = 6 if fall_speed < 700 else 14
            self.particles.burst(player.rect.midbottom, DUST, count,
                                 speed=(40, 120), angle=(-170, -10))
            if fall_speed > 700:
                self.camera.add_trauma(0.35)

    def check_slimes(self):
        player = self.player
        for slime in pygame.sprite.spritecollide(
                player, self.slimes, False):
            if is_stomp(player, slime):
                slime.kill()
                player.vel.y = -JUMP_SPEED * 0.6
                self.sounds.play("explosion")
                self.camera.add_trauma(0.25)
                self.particles.burst(slime.rect.center, SLIME_GREEN,
                                     18, speed=(80, 220), size=5)
            elif self.hurt_timer <= 0:
                self.lose_life()
                break

    def collect_lanterns(self):
        for spot in self.lanterns[:]:
            box = pygame.Rect(spot[0] + 8, spot[1], 16, 28)
            if self.player.rect.colliderect(box):
                self.lanterns.remove(spot)
                self.sounds.play("coin")
                self.particles.burst(box.center, GOLD, 16,
                                     angle=(-180, 180), gravity=False)

    def lights(self):
        radius = BASE_LIGHT + LIGHT_PER_LANTERN * self.found
        flicker = round(math.sin(self.time * 9) * 2)
        result = [(self.player.rect.center, radius + flicker)]
        for x, y in self.lanterns:
            result.append(((x + 16, y + 16), 40))
        if self.found == self.total:
            result.append((self.door.center, 90))
        return result

    def draw_door(self, screen, offset):
        rect = self.door.move(-offset[0], -offset[1])
        is_open = self.found == self.total
        pygame.draw.rect(screen, (60, 45, 70), rect.inflate(8, 6),
                         border_radius=6)
        pygame.draw.rect(screen, GOLD if is_open else (25, 20, 40),
                         rect, border_radius=4)

    def draw(self, screen, backdrop, lantern, font, big_font):
        offset = self.camera.offset
        backdrop.draw(screen, offset)
        self.level.draw(screen, offset)
        self.draw_door(screen, offset)
        draw_lanterns(screen, lantern, self.lanterns, offset,
                      self.time)
        for slime in self.slimes:
            slime.draw(screen, offset)
        if self.hurt_timer <= 0 or int(self.hurt_timer * 10) % 2:
            if self.state != "over":
                self.player.draw(screen, offset)
        self.darkness.draw(screen, self.lights(), offset)
        self.particles.draw(screen, offset)
        self.draw_hud(screen, font, big_font)

    def draw_hud(self, screen, font, big_font):
        draw_text(screen, font, f"LANTERNS {self.found}/{self.total}",
                  GOLD, topleft=(16, 12))
        draw_text(screen, font, f"LIVES {self.lives}",
                  topright=(WIDTH - 16, 12))
        center = (WIDTH // 2, HEIGHT // 2 - 30)
        below = (WIDTH // 2, HEIGHT // 2 + 30)
        if self.state == "over":
            draw_text(screen, big_font, "GAME OVER", center=center)
            draw_text(screen, font, "Press Enter to try again",
                      center=below)
        elif self.state == "complete":
            draw_text(screen, big_font, "LEVEL COMPLETE", GOLD,
                      center=center)
            draw_text(screen, font, f"Time: {self.time:.1f} s"
                      " - press Enter to play again", center=below)


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Lantern Run")
    clock = pygame.time.Clock()
    font = pygame.font.Font(None, 36)
    big_font = pygame.font.Font(None, 80)
    backdrop = make_backdrop()
    lantern = pygame.image.load(IMAGES / "lantern.png")
    lantern = lantern.convert_alpha()
    sounds = Sounds(["jump", "coin", "hit", "explosion"])
    game = Game(sounds)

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
                elif event.key == pygame.K_RETURN and \
                        game.state != "playing":
                    game = Game(sounds)

        game.update(dt, pygame.key.get_pressed())
        game.draw(screen, backdrop, lantern, font, big_font)
        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
