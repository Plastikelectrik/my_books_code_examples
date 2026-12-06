import pygame


class Popup(pygame.sprite.Sprite):
    LIFETIME = 0.6

    def __init__(self, font, text, pos, *groups):
        super().__init__(*groups)
        self.base = font.render(text, True, (250, 200, 70))
        self.image = self.base.copy()
        self.pos = pygame.Vector2(pos)
        self.rect = self.image.get_rect(center=pos)
        self.age = 0.0

    def update(self, dt):
        self.age += dt
        if self.age >= self.LIFETIME:
            self.kill()
            return
        self.pos.y -= 40 * dt
        self.image = self.base.copy()
        self.image.set_alpha(int(255 * (1 - self.age / self.LIFETIME)))
        self.rect = self.image.get_rect(center=self.pos)
