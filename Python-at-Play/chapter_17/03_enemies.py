# enemies.py - slimes for Lantern Run
import pygame

from anim import Animation, slice_sheet
from settings import IMAGES, SOLID, TILE

PATROL_SPEED = 45
CHASE_SPEED = 100
SIGHT = 180
GIVE_UP_TIME = 2.0


def load_slime_frames():
    sheet = pygame.image.load(IMAGES / "slime_sheet.png")
    return slice_sheet(sheet.convert_alpha(), 32, 32)[0]


class Slime(pygame.sprite.Sprite):
    def __init__(self, spawn, frames):
        super().__init__()
        self.rect = pygame.Rect(0, 0, 26, 18)
        self.rect.midbottom = (spawn[0] + 16, spawn[1] + 32)
        self.x = float(self.rect.x)
        self.home = self.rect.centerx
        self.direction = 1
        self.state = "patrol"
        self.lost_time = 0.0
        self.walk = Animation(frames, fps=4)
        self.image = frames[0]

    def sees(self, player):
        dx = abs(player.rect.centerx - self.rect.centerx)
        dy = abs(player.rect.bottom - self.rect.bottom)
        return dx < SIGHT and dy < 48

    def blocked(self, level, direction):
        if level.solids_near(self.rect.move(direction * 2, 0)):
            return True
        x = (self.rect.right + 1 if direction > 0
             else self.rect.left - 1)
        return level.kind_at(x // TILE, self.rect.bottom // TILE) \
            not in SOLID

    def think(self, dt, player):
        seen = self.sees(player)
        if self.state == "patrol" and seen:
            self.state = "chase"
        elif self.state == "chase":
            self.lost_time = 0 if seen else self.lost_time + dt
            if self.lost_time > GIVE_UP_TIME:
                self.state = "return"
        elif self.state == "return":
            if seen:
                self.state, self.lost_time = "chase", 0
            elif abs(self.rect.centerx - self.home) < 3:
                self.state = "patrol"

    def update(self, dt, level, player):
        self.think(dt, player)
        if self.state == "chase":
            target, speed = player.rect.centerx, CHASE_SPEED
        elif self.state == "return":
            target, speed = self.home, PATROL_SPEED
        else:
            target, speed = None, PATROL_SPEED

        if target is not None:
            self.direction = 1 if target > self.rect.centerx else -1
        if self.blocked(level, self.direction):
            if self.state == "patrol":
                self.direction = -self.direction
            speed = 0
        self.x += self.direction * speed * dt
        self.rect.x = round(self.x)
        self.walk.update(dt * (2 if self.state == "chase" else 1))
        self.image = self.walk.image

    def draw(self, surface, offset):
        rect = self.image.get_rect(midbottom=self.rect.midbottom)
        surface.blit(self.image, rect.move(-offset[0], -offset[1]))
