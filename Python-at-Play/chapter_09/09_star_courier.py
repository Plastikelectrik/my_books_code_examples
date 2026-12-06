# star_courier.py - version 0.1
import random
from pathlib import Path

import pygame

WIDTH, HEIGHT = 800, 600
FPS = 60
SHIP_SPEED = 320
IMAGES = Path(__file__).parent / "assets" / "images"
SCREEN = pygame.Rect(0, 0, WIDTH, HEIGHT)


def load(name):
    return pygame.image.load(IMAGES / name).convert_alpha()


class Mover(pygame.sprite.Sprite):
    def __init__(self, image, pos, vel, *groups):
        super().__init__(*groups)
        self.image = image
        self.pos = pygame.Vector2(pos)
        self.vel = pygame.Vector2(vel)
        self.rect = image.get_rect(center=self.pos)
        self.mask = pygame.mask.from_surface(image)

    def update(self, dt):
        self.pos += self.vel * dt
        self.rect.center = round(self.pos.x), round(self.pos.y)
        if not self.rect.colliderect(SCREEN.inflate(120, 120)):
            self.kill()


class Ship(Mover):
    def update(self, dt):
        keys = pygame.key.get_pressed()
        x = (keys[pygame.K_RIGHT] or keys[pygame.K_d]) - (
            keys[pygame.K_LEFT] or keys[pygame.K_a])
        y = (keys[pygame.K_DOWN] or keys[pygame.K_s]) - (
            keys[pygame.K_UP] or keys[pygame.K_w])
        direction = pygame.Vector2(x, y)
        if direction.length() > 0:
            direction = direction.normalize()
        self.pos += direction * SHIP_SPEED * dt
        self.rect.center = round(self.pos.x), round(self.pos.y)
        self.rect.clamp_ip(SCREEN)
        self.pos.update(self.rect.center)


def spawn_above(image, speed, *groups):
    x = random.randint(30, WIDTH - 30)
    vel = (random.uniform(-40, 40), speed)
    return Mover(image, (x, -30), vel, *groups)


def main():
    pygame.init()
    random.seed(3)
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    clock = pygame.time.Clock()
    background = pygame.image.load(IMAGES / "starfield.png").convert()
    crate_img, rock_img = load("crate.png"), load("asteroid.png")

    all_sprites = pygame.sprite.Group()
    crates = pygame.sprite.Group()
    asteroids = pygame.sprite.Group()
    ship = Ship(load("ship.png"), (WIDTH / 2, HEIGHT - 80), (0, 0),
                all_sprites)
    SPAWN_CRATE = pygame.event.custom_type()
    SPAWN_ROCK = pygame.event.custom_type()
    pygame.time.set_timer(SPAWN_CRATE, 1200)
    pygame.time.set_timer(SPAWN_ROCK, 900)
    for _ in range(4):                      # a few to start with
        for image, speed, group in ((crate_img, 90, crates),
                                    (rock_img, 140, asteroids)):
            sprite = spawn_above(image, speed, all_sprites, group)
            sprite.pos.y += random.uniform(80, 420)
    score, lives = 0, 3

    running = True
    while running and lives > 0:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == SPAWN_CRATE:
                spawn_above(crate_img, 90, all_sprites, crates)
            elif event.type == SPAWN_ROCK:
                spawn_above(rock_img, 140, all_sprites, asteroids)

        all_sprites.update(dt)
        collected = pygame.sprite.spritecollide(ship, crates, True)
        score += 10 * len(collected)
        if pygame.sprite.spritecollide(
                ship, asteroids, True, pygame.sprite.collide_mask):
            lives -= 1

        screen.blit(background, (0, 0))
        all_sprites.draw(screen)
        pygame.display.flip()
        pygame.display.set_caption(
            f"Star Courier - score {score} - lives {lives}")

    pygame.quit()
    print("Final score:", score)


if __name__ == "__main__":
    main()
