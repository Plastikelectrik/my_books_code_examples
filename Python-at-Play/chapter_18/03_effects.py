# effects.py - particles, lights, and sounds for Lantern Run
import random

import pygame

from settings import SOUNDS


class Particles:
    def __init__(self):
        self.items = []     # [pos, vel, life, max_life, color, size]

    def burst(self, pos, color, count=12, speed=(60, 160),
              angle=(-180, 0), life=0.5, size=4, gravity=True):
        for _ in range(count):
            vel = pygame.Vector2(random.uniform(*speed), 0)
            vel.rotate_ip(random.uniform(*angle))
            t = life * random.uniform(0.6, 1.0)
            self.items.append([pygame.Vector2(pos), vel, t, t,
                               color, size, gravity])

    def update(self, dt):
        for p in self.items:
            p[0] += p[1] * dt
            if p[6]:
                p[1].y += 600 * dt
            p[2] -= dt
        self.items = [p for p in self.items if p[2] > 0]

    def draw(self, surface, offset):
        for pos, _, life, max_life, color, size, _ in self.items:
            radius = max(1, round(size * life / max_life))
            center = (pos.x - offset[0], pos.y - offset[1])
            pygame.draw.circle(surface, color, center, radius)


def make_light(radius, strength=230, steps=24):
    light = pygame.Surface((radius * 2, radius * 2),
                           pygame.SRCALPHA)
    for i in range(steps):
        r = radius * (1 - i / steps)
        alpha = round(strength * (i + 1) / steps)
        pygame.draw.circle(light, (0, 0, 0, alpha),
                           (radius, radius), r)
    return light


class Darkness:
    def __init__(self, size, depth=225):
        self.surface = pygame.Surface(size, pygame.SRCALPHA)
        self.depth = depth
        self.cache = {}

    def light(self, radius):
        if radius not in self.cache:
            self.cache[radius] = make_light(radius)
        return self.cache[radius]

    def draw(self, screen, lights, offset):
        """lights: a list of (world_pos, radius) pairs."""
        self.surface.fill((0, 0, 0, self.depth))
        for (x, y), radius in lights:
            image = self.light(radius)
            pos = (x - offset[0] - radius, y - offset[1] - radius)
            self.surface.blit(image, pos,
                              special_flags=pygame.BLEND_RGBA_SUB)
        screen.blit(self.surface, (0, 0))


class Sounds:
    def __init__(self, names, volume=0.6):
        self.enabled = pygame.mixer.get_init() is not None
        self.sounds = {}
        if self.enabled:
            for name in names:
                sound = pygame.mixer.Sound(SOUNDS / f"{name}.wav")
                sound.set_volume(volume)
                self.sounds[name] = sound

    def play(self, name):
        if name in self.sounds:
            self.sounds[name].play()
