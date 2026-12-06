# player.py - the Lantern Run hero
import pygame

from anim import Animation, Animator, flipped, slice_sheet
from settings import IMAGES

GRAVITY = 1800
MAX_FALL = 900
RUN_SPEED = 220
ACCELERATION = 2400
AIR_CONTROL = 0.6
JUMP_SPEED = 700
JUMP_CUT = 2.5
COYOTE_TIME = 0.1
JUMP_BUFFER = 0.1


def approach(current, target, step):
    if current < target:
        return min(current + step, target)
    return max(current - step, target)


def load_hero_animations():
    sheet = pygame.image.load(IMAGES / "hero_sheet.png")
    rows = slice_sheet(sheet.convert_alpha(), 32, 32)
    right = {"idle": rows[0][:4], "run": rows[1][:6],
             "jump": rows[2][:2]}
    fps = {"idle": 6, "run": 12, "jump": 8}
    result = {}
    for facing, flip in ((1, False), (-1, True)):
        result[facing] = Animator(
            {name: Animation(flipped(f) if flip else f, fps[name])
             for name, f in right.items()}, "idle")
    return result


class Player(pygame.sprite.Sprite):
    def __init__(self, spawn):
        super().__init__()
        self.rect = pygame.Rect(0, 0, 18, 28)       # the hitbox
        self.rect.midbottom = (spawn[0] + 16, spawn[1] + 32)
        self.pos = pygame.Vector2(self.rect.topleft)
        self.vel = pygame.Vector2()
        self.on_ground = False
        self.coyote = 0.0
        self.buffer = 0.0
        self.facing = 1
        self.animators = load_hero_animations()
        self.image = self.animators[1].image
        self.just_jumped = self.just_landed = False

    def press_jump(self):
        self.buffer = JUMP_BUFFER

    def respawn(self, spawn):
        self.rect.midbottom = (spawn[0] + 16, spawn[1] + 32)
        self.pos.update(self.rect.topleft)
        self.vel.update(0, 0)

    def update(self, dt, level, keys):
        direction = (keys[pygame.K_RIGHT] or keys[pygame.K_d]) - (
            keys[pygame.K_LEFT] or keys[pygame.K_a])
        jump_held = (keys[pygame.K_SPACE] or keys[pygame.K_UP]
                     or keys[pygame.K_w])
        if direction:
            self.facing = direction

        accel = ACCELERATION * (1 if self.on_ground else AIR_CONTROL)
        self.vel.x = approach(self.vel.x, direction * RUN_SPEED,
                              accel * dt)
        self.vel.y = min(self.vel.y + GRAVITY * dt, MAX_FALL)
        if self.vel.y < 0 and not jump_held:
            self.vel.y += GRAVITY * dt * (JUMP_CUT - 1)

        self.buffer -= dt
        self.coyote -= dt
        self.just_jumped = False
        if self.buffer > 0 and self.coyote > 0:
            self.vel.y = -JUMP_SPEED
            self.buffer = self.coyote = 0
            self.just_jumped = True

        was_on_ground = self.on_ground
        self.move(dt, level)
        self.just_landed = self.on_ground and not was_on_ground
        if self.on_ground:
            self.coyote = COYOTE_TIME
        self.animate(dt)

    def move(self, dt, level):
        self.pos.x += self.vel.x * dt
        self.rect.x = round(self.pos.x)
        for tile in level.solids_near(self.rect):
            if self.vel.x > 0:
                self.rect.right = tile.left
            elif self.vel.x < 0:
                self.rect.left = tile.right
            self.vel.x = 0
            self.pos.x = self.rect.x

        self.on_ground = False
        self.pos.y += self.vel.y * dt
        self.rect.y = round(self.pos.y)
        for tile in level.solids_near(self.rect):
            if self.vel.y > 0:
                self.rect.bottom = tile.top
                self.on_ground = True
            elif self.vel.y < 0:
                self.rect.top = tile.bottom
            self.vel.y = 0
            self.pos.y = self.rect.y
        if not self.on_ground and self.vel.y >= 0:
            feet = self.rect.move(0, 1)
            self.on_ground = bool(level.solids_near(feet))

    def animate(self, dt):
        if not self.on_ground:
            state = "jump"
        elif abs(self.vel.x) > 20:
            state = "run"
        else:
            state = "idle"
        animator = self.animators[self.facing]
        animator.set_state(state)
        animator.update(dt)
        self.image = animator.image

    def draw(self, surface, offset):
        rect = self.image.get_rect(midbottom=self.rect.midbottom)
        surface.blit(self.image, rect.move(-offset[0], -offset[1]))
