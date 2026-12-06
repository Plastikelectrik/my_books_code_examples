import pygame


class Fade:
    def __init__(self, duration=0.4):
        self.duration = duration
        self.time = 0.0

    def update(self, dt):
        self.time = min(self.duration, self.time + dt)

    def alpha(self):
        return int(255 * (1 - self.time / self.duration))


fade = Fade()
for _ in range(3):
    fade.update(0.1)
print(fade.alpha())
