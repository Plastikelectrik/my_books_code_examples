# anim.py - animation helpers for Lantern Run
import pygame


def slice_sheet(sheet, frame_w, frame_h):
    return [[sheet.subsurface((x, y, frame_w, frame_h))
             for x in range(0, sheet.get_width(), frame_w)]
            for y in range(0, sheet.get_height(), frame_h)]


def flipped(frames):
    return [pygame.transform.flip(f, True, False) for f in frames]


class Animation:
    def __init__(self, frames, fps=10, loop=True):
        self.frames, self.loop = frames, loop
        self.frame_time = 1 / fps
        self.time = 0.0

    def update(self, dt):
        self.time += dt

    def reset(self):
        self.time = 0.0

    @property
    def image(self):
        i = int(self.time / self.frame_time)
        if self.loop:
            return self.frames[i % len(self.frames)]
        return self.frames[min(i, len(self.frames) - 1)]


class Animator:
    def __init__(self, animations, start):
        self.animations = animations
        self.state = start

    def set_state(self, state):
        if state != self.state:
            self.state = state
            self.animations[state].reset()

    def update(self, dt):
        self.animations[self.state].update(dt)

    @property
    def image(self):
        return self.animations[self.state].image
