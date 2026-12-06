# courier_objects.py - sounds and sprites for Star Courier
import random
from pathlib import Path

import pygame

WIDTH, HEIGHT = 800, 600
SCREEN = pygame.Rect(0, 0, WIDTH, HEIGHT)
HERE = Path(__file__).parent
IMAGES, SOUNDS = HERE / "assets" / "images", HERE / "assets" / "sounds"
SHIP_SPEED = 320


def load(name):
    return pygame.image.load(IMAGES / name).convert_alpha()


class SoundManager:
    def __init__(self, names):
        self.enabled = pygame.mixer.get_init() is not None
        self.muted = False
        self.sounds = {}
        if self.enabled:
            for name in names:
                self.sounds[name] = pygame.mixer.Sound(
                    SOUNDS / f"{name}.wav")
            pygame.mixer.music.load(SOUNDS / "music.wav")
            pygame.mixer.music.set_volume(0.35)
            pygame.mixer.music.play(loops=-1)

    def play(self, name):
        if self.enabled and not self.muted:
            self.sounds[name].play()

    def toggle_mute(self):
        self.muted = not self.muted
        if self.enabled:
            pygame.mixer.music.set_volume(0 if self.muted else 0.35)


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
        direction = pygame.Vector2(
            (keys[pygame.K_RIGHT] or keys[pygame.K_d])
            - (keys[pygame.K_LEFT] or keys[pygame.K_a]),
            (keys[pygame.K_DOWN] or keys[pygame.K_s])
            - (keys[pygame.K_UP] or keys[pygame.K_w]))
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
