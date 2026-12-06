# camera.py - a smooth, clamped camera with look-ahead and shake
import math
import random

import pygame

MAX_SHAKE = 12          # pixels at full trauma
TRAUMA_DECAY = 1.5      # trauma lost per second


class Camera:
    def __init__(self, view_size, bounds, speed=6, look_ahead=80):
        self.size = pygame.Vector2(view_size)
        self.bounds = pygame.Rect(bounds)
        self.speed = speed
        self.look_ahead = look_ahead
        self.pos = pygame.Vector2()
        self.trauma = 0.0
        self.shake = pygame.Vector2()
        self.shake_enabled = True

    def goal_for(self, focus, facing=0):
        goal = pygame.Vector2(focus) - self.size / 2
        goal.x += facing * self.look_ahead
        goal.x = max(self.bounds.left,
                     min(goal.x, self.bounds.right - self.size.x))
        goal.y = max(self.bounds.top,
                     min(goal.y, self.bounds.bottom - self.size.y))
        return goal

    def snap_to(self, focus, facing=0):
        self.pos = self.goal_for(focus, facing)

    def add_trauma(self, amount):
        self.trauma = min(1.0, self.trauma + amount)

    def update(self, dt, focus, facing=0):
        goal = self.goal_for(focus, facing)
        follow = 1 - math.exp(-self.speed * dt)
        self.pos += (goal - self.pos) * follow

        self.trauma = max(0.0, self.trauma - TRAUMA_DECAY * dt)
        power = MAX_SHAKE * self.trauma ** 2
        if not self.shake_enabled:
            power = 0
        self.shake.update(random.uniform(-power, power),
                          random.uniform(-power, power))

    @property
    def offset(self):
        return (round(self.pos.x + self.shake.x),
                round(self.pos.y + self.shake.y))

    def to_screen(self, world_pos):
        return pygame.Vector2(world_pos) - self.offset

    def to_world(self, screen_pos):
        return pygame.Vector2(screen_pos) + self.offset

    def visible(self, rect):
        view = pygame.Rect(self.offset, self.size)
        return view.colliderect(rect)
