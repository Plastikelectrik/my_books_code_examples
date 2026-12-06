# courier_fx.py - animations and effects for Star Courier
import math
import random

import pygame

from courier_objects import Mover


def slice_row(sheet, frame_w, frame_h, row=0):
    count = sheet.get_width() // frame_w
    return [sheet.subsurface((i * frame_w, row * frame_h,
                              frame_w, frame_h))
            for i in range(count)]


class Animation:
    def __init__(self, frames, fps=10, loop=True):
        self.frames, self.loop = frames, loop
        self.frame_time = 1 / fps
        self.time = 0.0

    def update(self, dt):
        self.time += dt

    @property
    def index(self):
        i = int(self.time / self.frame_time)
        if self.loop:
            return i % len(self.frames)
        return min(i, len(self.frames) - 1)

    @property
    def done(self):
        total = self.frame_time * len(self.frames)
        return not self.loop and self.time >= total

    @property
    def image(self):
        return self.frames[self.index]


class Explosion(pygame.sprite.Sprite):
    def __init__(self, frames, center, *groups):
        super().__init__(*groups)
        self.anim = Animation(frames, fps=16, loop=False)
        self.image = self.anim.image
        self.rect = self.image.get_rect(center=center)

    def update(self, dt):
        self.anim.update(dt)
        if self.anim.done:
            self.kill()
        else:
            self.image = self.anim.image


class Coin(Mover):
    def __init__(self, frames, pos, *groups):
        big = [pygame.transform.scale_by(f, 2) for f in frames]
        super().__init__(big[0], pos, (0, 70), *groups)
        self.anim = Animation(big, fps=12)
        self.anim.time = random.random()
        self.value = 50

    def update(self, dt):
        super().update(dt)
        self.anim.update(dt)
        self.image = self.anim.image
        pulse = 1 + 0.08 * math.sin(self.anim.time * math.tau)
        self.image = pygame.transform.scale_by(self.image, pulse)
        self.rect = self.image.get_rect(center=self.rect.center)


if __name__ == "__main__":
    pygame.init()
    screen = pygame.display.set_mode((800, 600))
    clock = pygame.time.Clock()
    sheet = pygame.image.load("assets/images/coin_sheet.png")
    coins = slice_row(sheet.convert_alpha(), 16, 16)
    boom_sheet = pygame.image.load(
        "assets/images/explosion_sheet.png").convert_alpha()
    booms = slice_row(boom_sheet, 48, 48)
    group = pygame.sprite.Group()
    for i in range(5):
        Coin(coins, (160 + i * 120, 180), group)
        boom = Explosion(booms, (160 + i * 120, 400), group)
        boom.anim.time = i * 0.08     # each at a different stage
    running = True
    while running:
        dt = clock.tick(60) / 1000
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
        group.update(dt)
        screen.fill((24, 22, 48))
        group.draw(screen)
        pygame.display.flip()
    pygame.quit()
