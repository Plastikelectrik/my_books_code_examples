import pygame


class Crate:
    def __init__(self, x, y, speed):
        self.pos = pygame.Vector2(x, y)
        self.vel = pygame.Vector2(0, speed)
        self.value = 10

    def update(self, dt):
        self.pos += self.vel * dt

    def is_off_screen(self, height):
        return self.pos.y > height + 20


crates = [Crate(100, 0, 80), Crate(300, -50, 120)]
for crate in crates:
    crate.update(0.5)
print([(c.pos.y, c.value) for c in crates])
